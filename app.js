const express = require('express')
const app = express()
const port = 3000
const mongoose = require('mongoose') 
const authroutes = require('./routes/authRoutes')
const cookieParser = require('cookie-parser')
const {authTocken,checkUser} = require('./middleware/authMiddleware')
const clientRoutes = require('./routes/clientRoutes') 
const documentRoutes = require('./routes/documentRoutes') 
const invoiceRoutes = require('./routes/invoiceRoutes') 
const clientLoginRoutes = require('./routes/clientLoginRoutes') 



// middleware
app.set('view engine','ejs')
app.use(express.static('public'))
app.use(express.json()) 
app.use(cookieParser()) 
app.use(express.urlencoded({ extended: true })) 

// mongodb connect 
mongoose.connect('mongodb://localhost:27017/auth-node',{
    // useNewUrlParser: true,
    // useUnifiedTopology: true
}).then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err)) 


// routes
app.use(checkUser)
app.use(clientRoutes) 
app.use(documentRoutes) 
app.use(invoiceRoutes) 
app.use('/client-login', clientLoginRoutes) 
// app.use('/', invoiceRoutes) 
app.use('/uploads', express.static('uploads')) 
  app.get('/', (req, res) => {
    res.render('home')
  })
  app.get('/private', authTocken,(req, res) => {
    res.render('private')
  })
  app.use(authroutes) 

  app.listen(port, () => {
    console.log(`Example app{ listening on port http://localhost:3000`)
  })
  
