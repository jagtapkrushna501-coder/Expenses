const mongoose = require('mongoose')


const ExpenseSchema = mongoose.Schema({
    name: String,
    amount: Number,
    category: String,
   date: {
        type: Date,
        default: Date.now // Automatically sets to today if not provided
    }
})

const Expense = mongoose.model('Expense', ExpenseSchema)


module.exports = Expense
