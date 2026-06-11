const Client = require('../models/Client') 

// Show all clients for logged-in user
module.exports.client_list = async (req, res) => {
  const userId = res.locals.user._id 
  const clients = await Client.find({ createdBy: userId }) 
  res.render('clients/index', { clients }) 
} 

// Show form to create new client
module.exports.client_create_get = (req, res) => {
  res.render('clients/new') 
} 

// Handle new client submission
module.exports.client_create_post = async (req, res) => {
  try {
    const { name, email, phone, company } = req.body 
    const newClient = await Client.create({
      name,
      email,
      phone,
      company,
      createdBy: res.locals.user._id
    }) 
    res.redirect('/clients') 
  } catch (err) {
    // console.log(err) 
    res.status(400).send('Error creating client') 
  }
} 



module.exports.client_edit_get = async (req, res) => {
  const client = await Client.findById(req.params.id)
  if (!client || client.createdBy.toString() !== res.locals.user._id.toString()) {
    return res.status(403).send('Unauthorized')
  }
  res.render('clients/edit', { client }) 
   // console.log(client) 
} 


module.exports.client_edit_post = async (req, res) => {
  const { name, email, phone, company } = req.body 
  const client = await Client.findById(req.params.id) 

  if (!client || client.createdBy.toString() !== res.locals.user._id.toString()) {
    return res.status(403).send('Unauthorized') 
  }

  client.name = name 
  client.email = email 
  client.phone = phone 
  client.company = company 

  await client.save() 
  res.redirect('/clients') 
} 


module.exports.client_delete_post = async (req, res) => {
  const client = await Client.findById(req.params.id) 

  if (!client || client.createdBy.toString() !== res.locals.user._id.toString()) {
    return res.status(403).send('Unauthorized') 
  }

  await Client.findByIdAndDelete(req.params.id) 
  res.redirect('/clients') 
} 
