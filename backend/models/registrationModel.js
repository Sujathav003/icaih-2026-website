const pool = require('../config/db');
const generateRef = require('../utils/refId');

const RegistrationModel = {
  async findByEmail(email) {
    const [rows] = await pool.query('SELECT * FROM registrations WHERE email = ? LIMIT 1', [email]);
    return rows[0] || null;
  },

  async create({ name, email, phone, organization, role, category }) {
    const refId = generateRef('REG');
    await pool.query(
      `INSERT INTO registrations (ref_id, name, email, phone, organization, role, category)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [refId, name, email, phone, organization, role, category]
    );
    return { refId };
  },

  async findAll() {
    const [rows] = await pool.query('SELECT * FROM registrations ORDER BY created_at DESC');
    return rows;
  }
};

module.exports = RegistrationModel;
