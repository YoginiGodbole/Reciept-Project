const mongoose = require('mongoose')

const studentSchema = new mongoose.Schema({
    name: String,
    course: String,
    admissionDate: {
        type: Date,
        default: Date.now
    },
    totalFee: Number,
    paidFee: Number,
    payments: [{
        amount: Number,
        date: {
            type: Date,
            default: Date.now
        }
    }]
})

module.exports = mongoose.model('Student', studentSchema)
