const express = require('express') 
const router = express.Router() 
const { authTocken } = require('../middleware/authMiddleware') 
const clientController = require('../controller/clientController') 


// const Client = require('../models/Client') 
// const Invoice = require('../models/Invoice') 


router.get('/clients', authTocken, clientController.client_list) 
router.get('/clients/new', authTocken, clientController.client_create_get) 
router.post('/clients', authTocken, clientController.client_create_post) 


router.get('/clients/:id/edit', authTocken, clientController.client_edit_get) 
router.post('/clients/:id', authTocken, clientController.client_edit_post) 
router.post('/clients/:id/delete', authTocken, clientController.client_delete_post) 




module.exports = router 
