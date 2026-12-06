const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { randomUUID } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

let userStore;

function createMongoUserStore() {
  const User = require('../models/User');
  return {
    findByEmail(email, includePassword = false) {
      const query = User.findOne({ email });
      return includePassword ? query.select('+password') : query;
    },
    createUser(details) {
      return User.create(details);
    },
    findById(id) {
      return User.findById(id);
    },
  };
}

function createLocalUserStore() {
  const { DatabaseSync } = require('node:sqlite');
  const dataDirectory = path.join(__dirname, '..', 'data');
  fs.mkdirSync(dataDirectory, { recursive: true });

  const database = new DatabaseSync(path.join(dataDirectory, 'hardware.sqlite'));
  database.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE COLLATE NOCASE,
      password TEXT NOT NULL,
      company TEXT NOT NULL DEFAULT '',
      phone TEXT NOT NULL DEFAULT '',
      role TEXT NOT NULL DEFAULT 'customer',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);

  function toUser(row) {
    if (!row) return null;
    return {
      _id: row.id,
      name: row.name,
      email: row.email,
      password: row.password,
      company: row.company,
      phone: row.phone,
      role: row.role,
      matchPassword(enteredPassword) {
        return bcrypt.compare(enteredPassword, row.password);
      },
    };
  }

  return {
    async findByEmail(email, includePassword = false) {
      const row = database.prepare(
        `SELECT id, name, email, ${includePassword ? 'password' : "'' AS password"}, company, phone, role
         FROM users WHERE email = ? COLLATE NOCASE`
      ).get(email);
      return toUser(row);
    },
    async createUser(details) {
      const id = randomUUID();
      const password = await bcrypt.hash(details.password, 10);
      try {
        database.prepare(
          `INSERT INTO users (id, name, email, password, company, phone)
           VALUES (?, ?, ?, ?, ?, ?)`
        ).run(id, details.name, details.email, password, details.company, details.phone);
      } catch (error) {
        if (error.message.includes('UNIQUE constraint failed: users.email')) {
          error.code = 11000;
          error.keyPattern = { email: 1 };
        }
        throw error;
      }
      return this.findById(id);
    },
    async findById(id) {
      return toUser(database.prepare(
        `SELECT id, name, email, '' AS password, company, phone, role FROM users WHERE id = ?`
      ).get(id));
    },
  };
}

async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (uri) {
    try {
      await mongoose.connect(uri, {
        dbName: process.env.MONGODB_DB || 'hardware_product',
        serverSelectionTimeoutMS: process.env.NODE_ENV === 'development' ? 3000 : 10000,
      });
      userStore = createMongoUserStore();
      console.log(`MongoDB connected: ${mongoose.connection.name}`);
      return userStore;
    } catch {
      if (process.env.NODE_ENV !== 'development') {
        throw new Error('Unable to connect to MongoDB. Check the URI, credentials, and network access.');
      }
      await mongoose.disconnect();
      console.warn('MongoDB is unavailable. Using the local development database at server/data/hardware.sqlite.');
    }
  } else if (process.env.NODE_ENV !== 'development') {
    throw new Error('MONGODB_URI is not configured. Add it to server/.env before starting the API.');
  } else {
    console.warn('MONGODB_URI is not configured. Using the local development database at server/data/hardware.sqlite.');
  }

  userStore = createLocalUserStore();
  return userStore;
}

function getUserStore() {
  if (!userStore) throw new Error('The database has not been initialized.');
  return userStore;
}

module.exports = connectDB;
module.exports.getUserStore = getUserStore;
