const Certs = require('../models/certs')

const allCerts = (req, res) =>{
    const page = req.query.page || 0
    const limit = 10

    Certs.find()
    .skip(page * limit)
    .limit(limit)
    .then((data) => {
        res.json(data);
    }).catch(err => {
        res.status(500).json({err: 'An error occured'})
    })
  }


module.exports = {
    allCerts
}