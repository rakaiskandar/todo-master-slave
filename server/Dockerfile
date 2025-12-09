# Gunakan image Node yang ringan
FROM node:20-alpine

WORKDIR /app

# Copy package files dulu (untuk cache layer)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy seluruh source code
COPY . .

# Expose port sesuai kode Anda (3000)
EXPOSE 3000

# Jalankan aplikasi
CMD ["npm", "start"]