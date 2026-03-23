const Certs = require('../models/certs')
const {errorMessage} = require('../modules/methods')

// Get all certs, 20 at a time
const allCerts = (req, res) =>{
    const page = req.query.page || 0
    const limit = 10

    Certs.find()
    .skip(page * limit)
    .limit(limit)
    .select('full_name cert_num dob')
    .then((data) => {
        res.json(data);
    }).catch(err => {
        errorMessage(res)
    })
  }

const addCert = (req, res) => {
    const data = req.body
    Certs.findOne({cert_num: data.cert_num, type: data.type})
    .then((result) => {
        if(result){
            res.json({mssg: 'Document already exists'})
        } else {
            const cert = new Certs(data)
            
            cert.save()
            .then((result) => {
                res.json(result)
            }).catch(err => {
                // console.log(err)
                errorMessage(res)
            })
        }
    }).catch(err => {
        errorMessage
    })
    
}

// Show a single cert details
const getOneCert = (req, res) => {
    const id = req.params.id
    Certs.findById(id)
    .then((result) => {
        if(result == null){
            res.status(404).json({mssg: 'Document not found'})
        } else {
            res.json({data: result})
        }
    }).catch (err => {
        errorMessage(res)
    })
}

// Delete a cert
const deleteCert = (req, res) => {
    const id = req.params.id
    Certs.findByIdAndDelete(id)
    .then((result) => {
        if(result){
            res.json({mssg: 'Document deleted'})
        } else {
            res.json({mssg: 'Document already deleted'})
        }
    }).catch (err => {
        errorMessage(res)
    })
}


module.exports = {
    allCerts,
    getOneCert,
    deleteCert,
    addCert
}