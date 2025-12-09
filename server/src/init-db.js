import pool from './db.js';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function initDatabase() {
  let retries = 5; // Coba maksimal 5 kali
  
  while (retries > 0) {
    try {
      console.log(`🔄 Connecting to database... (Attempts left: ${retries})`);
      
      // Coba query sederhana dulu untuk cek koneksi
      await pool.query('SELECT 1'); 

      // Jika koneksi sukses, baru create table
      await pool.query(`
        CREATE TABLE IF NOT EXISTS todos (
          id SERIAL PRIMARY KEY,
          title VARCHAR(255) NOT NULL,
          description TEXT,
          completed BOOLEAN DEFAULT FALSE,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);

      console.log('✅ Database connected and tables initialized successfully');
      return; // Keluar dari fungsi jika sukses

    } catch (error) {
      console.error(`❌ Database connection failed: ${error.message}`);
      retries -= 1;
      
      if (retries === 0) {
        console.error('💀 Could not connect to database after multiple attempts. Exiting.');
        throw error; // Lempar error agar container restart
      }

      console.log('⏳ Waiting 5 seconds before retrying...');
      await wait(5000); // Tunggu 5 detik
    }
  }
}