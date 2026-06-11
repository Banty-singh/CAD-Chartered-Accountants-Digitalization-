const express = require('express') 
const router = express.Router() 
const Client = require('../models/Client') 
const Invoice = require('../models/Invoice') 

// GET login form
router.get('/login', (req, res) => {
  res.render('clientLogin') 
}) 

// POST login and show invoices
router.post('/login', async (req, res) => {
  const { email, phone } = req.body 

  try {
    const client = await Client.findOne({ email, phone }) 
    if (!client) {
      return res.render('clientLogin', { error: 'Invalid email or phone number' }) 
    }

    const invoices = await Invoice.find({ client: client._id }) 
    res.render('clientInvoices', { client, invoices }) 
  } catch (err) {
    res.status(500).send('Server error') 
  }
}) 

module.exports = router 
