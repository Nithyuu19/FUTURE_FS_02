/**
 * Seeder — populates DB with sample admin user + leads
 * Run:  node utils/seeder.js
 * Clear: node utils/seeder.js --clear
 */

require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Lead = require('../models/Lead');

const sampleLeads = [
  { name: 'Alice Johnson', email: 'alice@example.com', phone: '+91-9876543210', source: 'website', status: 'new', company: 'Acme Corp', message: 'Interested in your services' },
  { name: 'Bob Williams', email: 'bob@example.com', phone: '+91-9123456789', source: 'referral', status: 'contacted', company: 'TechStart' },
  { name: 'Carol Davis', email: 'carol@example.com', source: 'social', status: 'converted', company: 'GreenLeaf Ltd' },
  { name: 'David Martinez', email: 'david@example.com', phone: '+91-9988776655', source: 'manual', status: 'lost', message: 'No longer interested' },
  { name: 'Eva Chen', email: 'eva@example.com', source: 'website', status: 'new', company: 'Sunrise Tech', message: 'Looking for a quote' },
];

const seed = async () => {
  await connectDB();

  try {
    if (process.argv[2] === '--clear') {
      await User.deleteMany();
      await Lead.deleteMany();
      console.log('🗑️  Database cleared');
      process.exit(0);
    }

    // Create admin user
    const existing = await User.findOne({ email: 'admin@minicrm.com' });
    if (!existing) {
      await User.create({
        name: 'Admin User',
        email: 'admin@minicrm.com',
        password: 'admin123',
        role: 'admin',
      });
      console.log('👤 Admin user created: admin@minicrm.com / admin123');
    }

    // Create sample leads
    await Lead.deleteMany();
    await Lead.insertMany(sampleLeads);
    console.log(`✅ Inserted ${sampleLeads.length} sample leads`);

    process.exit(0);
  } catch (err) {
    console.error('❌ Seeder error:', err.message);
    process.exit(1);
  }
};

seed();
