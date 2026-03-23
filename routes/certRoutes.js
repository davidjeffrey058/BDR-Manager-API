const express = require('express')
const certController = require('../controllers/certController')
const certRouter = express.Router()

certRouter.get('/', certController.allCerts)

module.exports = certRouter