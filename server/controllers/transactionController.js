const Transaction = require('../models/Transaction');

// @desc    Get all transactions
// @route   GET /api/transactions
// @access  Public
const getTransactions = async (req, res, next) => {
  try {
    const { search, type, category, page = 1, limit = 10 } = req.query;
    
    // Build query object
    let query = {};
    
    // Search by title or description
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Filter by type
    if (type && type !== 'all') {
      query.type = type;
    }
    
    // Filter by category
    if (category) {
      query.category = { $regex: category, $options: 'i' };
    }
    
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const startIndex = (pageNum - 1) * limitNum;

    const total = await Transaction.countDocuments(query);
    
    const transactions = await Transaction.find(query)
      .sort({ date: -1, createdAt: -1 })
      .skip(startIndex)
      .limit(limitNum);
    
    res.status(200).json({
      transactions,
      currentPage: pageNum,
      totalPages: Math.ceil(total / limitNum),
      totalTransactions: total
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single transaction
// @route   GET /api/transactions/:id
// @access  Public
const getTransactionById = async (req, res, next) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    
    if (!transaction) {
      res.status(404);
      throw new Error('Transaction not found');
    }
    
    res.status(200).json(transaction);
  } catch (error) {
    next(error);
  }
};

// @desc    Create transaction
// @route   POST /api/transactions
// @access  Public
const createTransaction = async (req, res, next) => {
  try {
    const { title, description, amount, type, date, category } = req.body;
    
    if (!title || !amount || !type || !date) {
      res.status(400);
      throw new Error('Please provide all required fields (title, amount, type, date)');
    }
    
    if (amount <= 0) {
      res.status(400);
      throw new Error('Amount must be greater than 0');
    }
    
    const transaction = await Transaction.create({
      title,
      description,
      amount,
      type,
      date,
      category
    });
    
    res.status(201).json(transaction);
  } catch (error) {
    next(error);
  }
};

// @desc    Update transaction
// @route   PUT /api/transactions/:id
// @access  Public
const updateTransaction = async (req, res, next) => {
  try {
    let transaction = await Transaction.findById(req.params.id);
    
    if (!transaction) {
      res.status(404);
      throw new Error('Transaction not found');
    }
    
    const { amount } = req.body;
    if (amount !== undefined && amount <= 0) {
      res.status(400);
      throw new Error('Amount must be greater than 0');
    }
    
    transaction = await Transaction.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    
    res.status(200).json(transaction);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete transaction
// @route   DELETE /api/transactions/:id
// @access  Public
const deleteTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    
    if (!transaction) {
      res.status(404);
      throw new Error('Transaction not found');
    }
    
    await transaction.deleteOne();
    
    res.status(200).json({ message: 'Transaction removed', id: req.params.id });
  } catch (error) {
    next(error);
  }
};

// @desc    Get transaction stats (total income, expense, balance)
// @route   GET /api/transactions/summary/stats
// @access  Public
const getTransactionStats = async (req, res, next) => {
  try {
    const transactions = await Transaction.find();
    
    const stats = transactions.reduce(
      (acc, curr) => {
        if (curr.type === 'income') {
          acc.totalIncome += curr.amount;
          acc.incomeCount += 1;
          
          const cat = curr.category || 'Other';
          if (!acc.incomeByCategory[cat]) {
            acc.incomeByCategory[cat] = 0;
          }
          acc.incomeByCategory[cat] += curr.amount;
        } else if (curr.type === 'expense') {
          acc.totalExpense += curr.amount;
          acc.expenseCount += 1;
          
          const cat = curr.category || 'Other';
          if (!acc.expenseByCategory[cat]) {
            acc.expenseByCategory[cat] = 0;
          }
          acc.expenseByCategory[cat] += curr.amount;
        }
        acc.totalTransactions += 1;
        return acc;
      },
      {
        totalIncome: 0,
        totalExpense: 0,
        balance: 0,
        totalTransactions: 0,
        incomeCount: 0,
        expenseCount: 0,
        expenseByCategory: {},
        incomeByCategory: {}
      }
    );
    
    stats.balance = stats.totalIncome - stats.totalExpense;
    
    stats.expenseCategoryData = Object.keys(stats.expenseByCategory).map(key => ({
      name: key,
      value: stats.expenseByCategory[key]
    }));
    
    stats.categoryData = stats.expenseCategoryData; // backwards compatibility
    
    stats.incomeCategoryData = Object.keys(stats.incomeByCategory).map(key => ({
      name: key,
      value: stats.incomeByCategory[key]
    }));
    
    res.status(200).json(stats);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTransactions,
  getTransactionById,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  getTransactionStats
};
