const express = require('express');
const mongoose = require('mongoose');
const app = express();
const Product = require('./models/product.model')
const productRoute = require('./routes/product.route')

//middleware
app.use(express.json())
app.use(express.urlencoded({extended: false}))

//routes
app.use('/api/products', productRoute)


app.get('/', (req, res)=>{
    res.send("hello for Node API");
})

//connect to mongodb
mongoose.connect("mongodb+srv://akila1326_db_user:zmKQuCjLoVCrN7AB@backenddb.zplikw3.mongodb.net/Node-API?retryWrites=true&w=majority&appName=BackendDB")
.then(()=>{
    console.log('Connected to MongoDB');
    app.listen(3000, ()=>{
    console.log('Server is listening on port 3000....');
})
})
.catch((err)=>{
    console.log(err);
})

//mongodb+srv://<db_username>:<db_password>@backenddb.zplikw3.mongodb.net/?retryWrites=true&w=majority&appName=BackendDB