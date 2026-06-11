const Document = require('../models/Document') 

module.exports.upload_get = (req, res) => {
  res.render('documents/upload', { clientId: req.params.clientId }) 
} 

module.exports.upload_post = async (req, res) => {
  const file = req.file 
  if (!file) return res.status(400).send('No file uploaded') 

  const document = await Document.create({
    filename: file.filename,
    originalname: file.originalname,
    client: req.params.clientId,
    uploadedBy: res.locals.user._id
  }) 

  res.redirect(`/clients/${req.params.clientId}/documents`) 
} 

module.exports.document_list = async (req, res) => {
  const documents = await Document.find({ client: req.params.clientId }) 
  res.render('documents/list', { documents }) 
} 
