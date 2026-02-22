const Expense = require('../models/Expense.js')





async function getExpense(req, res) {
    try {
        const result = await Expense.find()
        res.status(200).json(result)
    } catch (error) {
        res.status(201).json({message: error})
    }
}

async function addExpense(req, res) {
const {name, amount, category,date} = req.body

    try {
        const result = await Expense.create({name, amount, category,date})

        res.status(200).json({message:'Expense Added...'})
        
    } catch (error) {
        res.status(201).json({message: error})
    }
}


 async function updateExpense(req, res){

    const {id} = req.params
const {name, amount, category} = req.body

    try {
        const result = await Expense.findByIdAndUpdate(id,{name, amount, category,date})

        res.status(200).json({message:'Updated successfully'})
        
    } catch (error) {
        res.status(201).json({message: error})
    }
}



 async function deleteExpense(req, res) {

    const {id} = req.params


    try {
        const result = await Expense.findByIdAndDelete(id)

        res.status(200).json({message:'deleted successfully'})
        
    } catch (error) {
        res.status(201).json({message: error})
    }
}
async function getTotalAddition(req, res) {
    try {
        const result = await Expense.aggregate([
            {
                $group: {
                    _id: null,
                    totalAmount: { $sum: "$amount" }
                }
            }
        ]);
        // If no expenses exist, return 0
        const total = result.length > 0 ? result[0].totalAmount : 0;
        res.status(200).json({ total });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = { getExpense, addExpense, updateExpense, deleteExpense, getTotalAddition }
 



