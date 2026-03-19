const express = require('express')
const mongoose = require('mongoose')
const Certs = require('./models/certs')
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

  app.get('/', (req, res) =>{
    Certs.find()
    .then((data) => {
        res.json(data);
    }).catch(err => {
        res.status(500).json({err: 'An error occured'})
    })
  })