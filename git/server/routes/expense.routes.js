const express = require('express')
const { getExpense, addExpense, updateExpense, deleteExpense,  getTotalAddition } = require('../Controllers/user')



const router = express()

router.get('/' , getExpense)

router.post('/add', addExpense)

router.put('/edit/:id', updateExpense )

router.delete('/del/:id', deleteExpense)

router.get('/total', getTotalAddition);

module.exports = router