const express = require('express');

const mongoose = require('mongoose')

const databaseConnection = require('./config/db.js')

const expenseroutes = require('./routes/expense.routes.js')

const cors = require('cors')



const app = express();

require('dotenv').config()

app.use(cors())
app.use(express.json())
app.use('/api/v2', expenseroutes)

const port = process.env.port|| 4001

databaseConnection()





app.listen(port, function(){
    console.log(`Server is running at port ${port}`)
})