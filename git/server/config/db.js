const mongoose = require('mongoose');


function databaseConnection(){
    mongoose.connect('mongodb://localhost:27017/money')
.then(()=>{ console.log("connection successful with mongodb")})
.catch(()=>{console.log(err)})
}

module.exports = databaseConnection