require('dotenv').config()
const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3')
const { PrismaClient } = require('@prisma/client')

const connectionString = `${process.env.DATABASE_URL}`;

const adapter = new PrismaBetterSqlite3({url: connectionString})
const prisma = new PrismaClient({adapter})

module.exports = prisma;