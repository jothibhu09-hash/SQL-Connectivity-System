import Database from 'better-sqlite3';

const db = new Database('payroll.db');

// const createTableSQL = `
//   CREATE TABLE IF NOT EXISTS users (
//     id INTEGER PRIMARY KEY AUTOINCREMENT,
//     name TEXT NOT NULL,
//     email TEXT UNIQUE,
//     created_at DATETIME DEFAULT CURRENT_TIMESTAMP
//   );
// `;

// const createTableSQL = `
//   CREATE TABLE IF NOT EXISTS skillhiresignup (
//     sno INTEGER PRIMARY KEY AUTOINCREMENT,
//     email TEXT UNIQUE,
//     name TEXT NOT NULL,
//     pass TEXT NOT NULL,
//     p_number TEXT NOT NULL,
//     birth_date TEXT,
//     occupation TEXT NOT NULL
// );`;

//  const createTableSQL = `INSERT INTO skillhiresignup (email, name, pass, p_number, birth_date, occupation)
// VALUES
// ('alex.johnson@example.com', 'Alex Johnson', 'alex123', '9876543210', '1998-05-14', 'Software Engineer'),
// ('maria.smith@example.com', 'Maria Smith', 'mariaPass', '9123456780', '2001-09-25', 'Graphic Designer'),
// ('rahul.verma@example.com', 'Rahul Verma', 'rahul@2024', '9988776655', '2000-03-09', 'Student'),
// ('lisa.wong@example.com', 'Lisa Wong', 'lisaw!234', '9001122334', '1997-12-02', 'Data Analyst'),
// ('daniel.roberts@example.com', 'Daniel Roberts', 'dan!el098', '9786453210', '1995-06-18', 'Teacher');`


// const createTableSQL = `
//   CREATE TABLE IF NOT EXISTS skillhirepost (
//     sno INTEGER PRIMARY KEY AUTOINCREMENT,
//     post_data TEXT NOT NULL,    -- JSON containing both text and media
//     post_time TEXT NOT NULL,
//     likes INTEGER DEFAULT 0,
//     views INTEGER DEFAULT 0,
//     shares INTEGER DEFAULT 0,
//     user_id INTEGER            -- optional: who posted

// );`;

// const createTableSQL = `
//   CREATE TABLE IF NOT EXISTS skillhirechatdata (
//     sno INTEGER PRIMARY KEY AUTOINCREMENT,
//     sender_id TEXT NOT NULL,        -- changed from 'from'
//     receiver_id TEXT NOT NULL,      -- changed from 'to'
//     post_data TEXT,                 -- JSON containing text/media
//     post_time TEXT DEFAULT (strftime('%d-%m-%y %H:%M:%S','now')),
//     likes INTEGER DEFAULT 0,
//     views INTEGER DEFAULT 0,
//     shares INTEGER DEFAULT 0,
//     user_id TEXT                    -- who posted
// );
// `;

//  const createTableSQL = `
// delete FROM skillhireskilltable   `;



// console.log(db.prepare(createTableSQL).run());


console.log('Table created or already exists.');
