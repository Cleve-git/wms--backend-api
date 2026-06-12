const { PrismaClient } = require('@prisma/client');
const { Pool } = require('pg');
const { PrismaPg } = require('@prisma/adapter-pg');

// Memanggil dotenv agar file ini bisa membaca URL dari .env
require('dotenv').config(); 

// 1. Membuat antrean koneksi (Connection Pool) ke PostgreSQL
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// 2. Membungkus pool tersebut dengan Prisma Adapter
const adapter = new PrismaPg(pool);

// 3. Inisialisasi Prisma Client (Di Prisma v7, wajib memasukkan adapter)
const prisma = new PrismaClient({ adapter });

module.exports = prisma;