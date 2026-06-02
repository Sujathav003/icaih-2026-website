const RegistrationModel = require('../models/registrationModel');

function isEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(val || '').trim());
}

function sanitize(val) {
  return String(val || '').trim();
}

const RegistrationService = {
  async register(body) {
    const name         = sanitize(body.name);
    const email        = sanitize(body.email).toLowerCase();
    const phone        = sanitize(body.phone);
    const organization = sanitize(body.organization);
    const role         = sanitize(body.role)     || 'Attendee';
    const category     = sanitize(body.category) || 'General';

    // Validate
    if (!name || !email || !phone || !organization) {
      throw { status: 400, message: 'Name, email, phone, and organization are required.' };
    }
    if (!isEmail(email)) {
      throw { status: 400, message: 'Please enter a valid email address.' };
    }

    // Check duplicate
    const existing = await RegistrationModel.findByEmail(email);
    if (existing) {
      throw { status: 409, message: 'This email is already registered. Reference ID: ' + existing.ref_id };
    }

    const { refId } = await RegistrationModel.create({ name, email, phone, organization, role, category });
    return { message: 'Registration submitted successfully.', id: refId };
  },

  async getAllRegistrations() {
    return RegistrationModel.findAll();
  },
};

module.exports = RegistrationService;
