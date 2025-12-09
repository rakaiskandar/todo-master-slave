# --- Stage 1: Build ---
FROM node:20-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install

# Copy source code DAN file .env
COPY . . 

COPY .env.production .env

# Build (Vite otomatis baca .env di folder ini)
RUN npm run build

# --- Stage 2: Serve ---
FROM nginx:alpine
# Kita hanya ambil folder dist. File .env TERTINGGAL di stage 1 (Aman).
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]