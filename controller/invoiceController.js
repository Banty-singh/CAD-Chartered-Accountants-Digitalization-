const Invoice = require('../models/Invoice') 
const Client = require('../models/Client') 

// Show form to create a new invoice
exports.invoice_create_get = async (req, res) => {
  const clientId = req.params.clientId 
  const client = await Client.findById(clientId) 
  res.render('invoices/new', { client }) 
} 

// Handle invoice creation (POST)
exports.invoice_create_post = async (req, res) => {
  try {
    const { amount, description, status } = req.body 
    const clientId = req.params.clientId 

    const invoice = new Invoice({
      client: clientId,
      amount,
      description,
      status
    }) 

    await invoice.save() 
    res.redirect(`/clients/${clientId}/invoices`) 
  } catch (err) {
    console.error('Error creating invoice:', err) 
    res.status(500).send('Error creating invoice') 
  }
} 

// List all invoices for a client
exports.invoice_list = async (req, res) => {
  try {
    const clientId = req.params.clientId 
    const client = await Client.findById(clientId) 
    const invoices = await Invoice.find({ client: clientId }) 

    res.render('invoices/index', { client, invoices }) 
  } catch (err) {
    console.error('Error fetching invoices:', err) 
    res.status(500).send('Error fetching invoices') 
  }
} 

// Handle invoice creation (POST)
exports.invoice_create_post = async (req, res) => {
  try {
    const { amount, description, status } = req.body 
    const clientId = req.params.clientId 

    console.log("🔧 Creating invoice...") 
    console.log("Client ID:", clientId) 
    console.log("Amount:", amount) 
    console.log("Description:", description) 
    console.log("Status:", status) 

    const invoice = new Invoice({
      client: clientId,
      amount,
      description,
      status
    }) 

    await invoice.save() 

    console.log("✅ Invoice saved:", invoice) 

    res.redirect(`/clients/${clientId}/invoices`) 
  } catch (err) {
    console.error('❌ Error creating invoice:', err.message) 
    res.status(500).send('Error creating invoice') 
  }
} 

