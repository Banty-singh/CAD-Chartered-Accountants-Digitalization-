const express = require('express') 
const router = express.Router() 
const invoiceController = require('../controller/invoiceController') 

// New invoice form
router.get('/clients/:clientId/invoices/new', invoiceController.invoice_create_get) 

// Create invoice
router.post('/clients/:clientId/invoices', invoiceController.invoice_create_post) 

// List invoices for a client
router.get('/clients/:clientId/invoices', invoiceController.invoice_list) 

module.exports = router 
