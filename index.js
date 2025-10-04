const express = require('express');
const path = require('path');
const dotenv = require('dotenv')
dotenv.config()
const { connectDB } = require('./Database/db');
const PORT = process.env.PORT
const app = express()
const router = require('./Routes/userRoutes')

app.use(express.json())

app.use(express.urlencoded({extended: true})); 
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs')
connectDB();
app.use('/api', router)

app.listen(PORT, () =>
console.log(`Servidor on em http://localhost:${PORT}`))