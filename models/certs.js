const mongoose = require('mongoose')
const Schema = mongoose.Schema

const CertSchema = new Schema({
    cert_num: { type: String, required: true, unique: true },
    full_name: { type: String, required: true, uppercase: true },
    category: { type: String, required: true },
    tag: { type: String },
    dob: { type: Date, required: true },
    reg_date: { type: Date, required: true },
    reg_code: { type: String, required: true },
    type: { type: String, required: true, enum: ['death', 'birth'] },
    alteration: [
        {
            type: { type: String, required: true },
            error: { type: String, required: true },
            correct: { type: String, required: true }
        }
    ]
}, { timestamps: true });
const Cert = mongoose.model('Cert', CertSchema)

module.exports = Cert