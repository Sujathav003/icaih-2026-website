const pool = require('../config/db');

async function initDB() {
  const conn = await pool.getConnection();
  try {
    // ── registrations ────────────────────────────────────────────────
    await conn.query(`
      CREATE TABLE IF NOT EXISTS registrations (
        id            INT AUTO_INCREMENT PRIMARY KEY,
        ref_id        VARCHAR(40) UNIQUE NOT NULL,
        name          VARCHAR(150) NOT NULL,
        email         VARCHAR(150) NOT NULL,
        phone         VARCHAR(30)  NOT NULL,
        organization  VARCHAR(200) NOT NULL,
        role          VARCHAR(80)  DEFAULT 'Attendee',
        category      VARCHAR(80)  DEFAULT 'General',
        created_at    DATETIME     DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // ── contacts ─────────────────────────────────────────────────────
    await conn.query(`
      CREATE TABLE IF NOT EXISTS contacts (
        id          INT AUTO_INCREMENT PRIMARY KEY,
        ref_id      VARCHAR(40) UNIQUE NOT NULL,
        name        VARCHAR(150) NOT NULL,
        email       VARCHAR(150) NOT NULL,
        phone       VARCHAR(30),
        subject     VARCHAR(200) DEFAULT 'General Enquiry',
        message     TEXT         NOT NULL,
        created_at  DATETIME     DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // ── sponsor_inquiries ─────────────────────────────────────────────
    await conn.query(`
      CREATE TABLE IF NOT EXISTS sponsor_inquiries (
        id              INT AUTO_INCREMENT PRIMARY KEY,
        ref_id          VARCHAR(40) UNIQUE NOT NULL,
        company_name    VARCHAR(200) NOT NULL,
        contact_person  VARCHAR(150) NOT NULL,
        email           VARCHAR(150) NOT NULL,
        phone           VARCHAR(30),
        sponsor_tier    VARCHAR(80)  NOT NULL,
        message         TEXT,
        created_at      DATETIME     DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log('✅  Database tables ready.');
  } finally {
    conn.release();
  }
}

module.exports = initDB;
