const mongoose = require('mongoose') 

const clientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Client name is required']
  },
  email: {
    type: String,
    required: [true, 'Client email is required']
  },
  phone: String,
  company: String,
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
}, { timestamps: true }) 

const Client = mongoose.model('Client', clientSchema) 

module.exports = Client 
