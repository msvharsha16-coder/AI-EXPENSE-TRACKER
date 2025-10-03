const Expense = require("../models/Expense");

exports.getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch expenses" });
  }
};

exports.addExpense = async (req, res) => {
  try {
    const { title, amount, category } = req.body;
    const expense = new Expense({ title, amount, category });
    await expense.save();
    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ error: "Failed to add expense" });
  }
};
