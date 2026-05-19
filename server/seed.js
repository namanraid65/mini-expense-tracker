const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Transaction = require('./models/Transaction');

dotenv.config();

const demoTransactions = [
  {
    title: 'Monthly Salary',
    amount: 65000,
    type: 'income',
    category: 'Salary',
    description: 'Tech Corp monthly payroll credit',
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) // 5 days ago
  },
  {
    title: 'Freelance Web Design',
    amount: 18500,
    type: 'income',
    category: 'Freelance/Side Hustle',
    description: 'Landing page design for client',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) // 3 days ago
  },
  {
    title: 'Mutual Fund Dividend',
    amount: 3200,
    type: 'income',
    category: 'Investments',
    description: 'Quarterly payout from index fund',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) // 1 day ago
  },
  {
    title: 'Weekly Groceries',
    amount: 4200,
    type: 'expense',
    category: 'Food & Dining',
    description: 'Bought veggies, milk, and groceries',
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000) // 4 days ago
  },
  {
    title: 'Electricity Bill',
    amount: 3150,
    type: 'expense',
    category: 'Utilities',
    description: 'Power department bill for previous month',
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000) // 4 days ago
  },
  {
    title: 'Gym Membership Renewal',
    amount: 2500,
    type: 'expense',
    category: 'Health & Fitness',
    description: 'Monthly gym subscription',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) // 3 days ago
  },
  {
    title: 'Petrol for Car',
    amount: 2000,
    type: 'expense',
    category: 'Transportation',
    description: 'Refueled tank at Indian Oil pump',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) // 2 days ago
  },
  {
    title: 'Weekend Dinner Out',
    amount: 3500,
    type: 'expense',
    category: 'Food & Dining',
    description: 'Dinner with family at restaurant',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) // 2 days ago
  },
  {
    title: 'Winter Jacket Purchase',
    amount: 4999,
    type: 'expense',
    category: 'Shopping',
    description: 'Bought jacket from Zara',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) // 1 day ago
  },
  {
    title: 'Netflix Subscription',
    amount: 649,
    type: 'expense',
    category: 'Entertainment',
    description: 'Premium Ultra HD monthly plan',
    date: new Date() // Today
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for seeding...');

    // Clear existing transactions if any (optional - user can decide. Let's append rather than delete, or clear and insert fresh. 
    // Usually, starting with a clean slate of 10 items is better for presentation).
    await Transaction.deleteMany();
    console.log('Cleared existing transactions.');

    await Transaction.insertMany(demoTransactions);
    console.log('Successfully inserted 10 demo transactions!');
    
    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
