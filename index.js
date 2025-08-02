const express = require('express')
const mongoose = require('mongoose')
const app = express()
const Product = require('./models/product.model.js')
const productRoutes = require('./routes/product.route.js')

app.use(express.json());
app.use(express.urlencoded({extended : false}));

app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
    res.send('Hello from the other side!');
});





  
mongoose.connect('mongodb+srv://mmameur:ltBlZc8opaUDPEWQ@firstproject.rmrthds.mongodb.net/?retryWrites=true&w=majority&appName=firstProject')
    .then(() => {
        console.log('connected');
        app.listen(3000, () => {
            console.log('server is running on port 3000');
        }
        );

    }).catch((err) => console.log("not connected because : ", err));