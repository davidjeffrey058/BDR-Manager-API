const express = require('express')
const mongoose = require('mongoose')
const certRoutes = require('./routes/certRoutes')
require('dotenv').config()
const app = express()

mongoose.connect(process.env.MONGO_URI)
  .then((result) => {
    console.log('connected');
    app.listen(4000);
  })
  .catch((err) => {
    console.log('Connection Error:', err);
  });

// Register view engine
app.set('view engine', 'ejs')

app.use(express.json())

app.get('/', (req, res) => {
  // res.json({mssg: 'Welcome to BDR Manager API'})
  res.render('index')
})

app.use('/api/certs', certRoutes)  

// 404 pages
app.use((req, res) => {
    res.status(404).json({error: "Path not found"})
})