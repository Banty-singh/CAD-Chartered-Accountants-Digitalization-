const mongoose = require('mongoose') 

const documentSchema = new mongoose.Schema({
  filename: String,
  originalname: String,
  uploadDate: {
    type: Date,
    default: Date.now
  },
  client: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Client'
  },
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}) 

module.exports = mongoose.model('Document', documentSchema) 
