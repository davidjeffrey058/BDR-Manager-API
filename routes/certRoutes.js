const express = require('express')
const certController = require('../controllers/certController')
const certRouter = express.Router()
const {checkDocId} = require('../modules/methods')

certRouter.get('/', certController.allCerts)
certRouter.post('/', certController.addCert)
certRouter.get('/:id', checkDocId, certController.getOneCert)
certRouter.delete('/:id', checkDocId, certController.deleteCert)

module.exports = certRouter