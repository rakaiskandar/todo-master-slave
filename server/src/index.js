import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { cors } from 'hono/cors';
import { query } from './db.js';
import { initDatabase } from './init-db.js';
import dotenv from 'dotenv';

dotenv.config();

// Initialize database tables
await initDatabase();

const app = new Hono();

// Enable CORS
app.use('/*', cors());

// Get all todos
app.get('/api/todos', async (c) => {
  try {
    const result = await query('SELECT * FROM todos ORDER BY created_at DESC');
    return c.json(result.rows);
  } catch (error) {
    console.error('Error fetching todos:', error);
    return c.json({ error: 'Failed to fetch todos' }, 500);
  }
});

// Get a single todo
app.get('/api/todos/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const result = await query('SELECT * FROM todos WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return c.json({ error: 'Todo not found' }, 404);
    }
    
    return c.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching todo:', error);
    return c.json({ error: 'Failed to fetch todo' }, 500);
  }
});

// Create a new todo
app.post('/api/todos', async (c) => {
  try {
    const { title, description } = await c.req.json();
    
    if (!title) {
      return c.json({ error: 'Title is required' }, 400);
    }
    
    const result = await query(
      'INSERT INTO todos (title, description, completed) VALUES ($1, $2, $3) RETURNING *',
      [title, description || '', false]
    );
    
    return c.json(result.rows[0], 201);
  } catch (error) {
    console.error('Error creating todo:', error);
    return c.json({ error: 'Failed to create todo' }, 500);
  }
});

// Update a todo
app.put('/api/todos/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const { title, description, completed } = await c.req.json();
    
    const result = await query(
      'UPDATE todos SET title = COALESCE($1, title), description = COALESCE($2, description), completed = COALESCE($3, completed), updated_at = NOW() WHERE id = $4 RETURNING *',
      [title, description, completed, id]
    );
    
    if (result.rows.length === 0) {
      return c.json({ error: 'Todo not found' }, 404);
    }
    
    return c.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating todo:', error);
    return c.json({ error: 'Failed to update todo' }, 500);
  }
});

// Delete a todo
app.delete('/api/todos/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const result = await query('DELETE FROM todos WHERE id = $1 RETURNING *', [id]);
    
    if (result.rows.length === 0) {
      return c.json({ error: 'Todo not found' }, 404);
    }
    
    return c.json({ message: 'Todo deleted successfully' });
  } catch (error) {
    console.error('Error deleting todo:', error);
    return c.json({ error: 'Failed to delete todo' }, 500);
  }
});

// Toggle todo completion
app.patch('/api/todos/:id/toggle', async (c) => {
  try {
    const id = c.req.param('id');
    const result = await query(
      'UPDATE todos SET completed = NOT completed, updated_at = NOW() WHERE id = $1 RETURNING *',
      [id]
    );
    
    if (result.rows.length === 0) {
      return c.json({ error: 'Todo not found' }, 404);
    }
    
    return c.json(result.rows[0]);
  } catch (error) {
    console.error('Error toggling todo:', error);
    return c.json({ error: 'Failed to toggle todo' }, 500);
  }
});

// Health check
app.get('/health', (c) => {
  return c.json({ status: 'ok' });
});

const port = process.env.PORT || 3000;

console.log(`Server is running on port ${port}`);

serve({
  fetch: app.fetch,
  port: parseInt(port),
});
