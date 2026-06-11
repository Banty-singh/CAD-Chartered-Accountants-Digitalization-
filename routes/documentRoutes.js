const express = require('express') 
const router = express.Router() 
const { authTocken } = require('../middleware/authMiddleware') 
const upload = require('../middleware/upload') 
const documentController = require('../controller/documentController') 

// Show upload form
router.get('/clients/:clientId/documents/upload', authTocken, documentController.upload_get) 

// Handle file upload
router.post('/clients/:clientId/documents', authTocken, upload.single('document'), documentController.upload_post) 

// Show all documents for a client
router.get('/clients/:clientId/documents', authTocken, documentController.document_list) 

module.exports = router 
