require('dotenv').config();
const express = require('express');
const ValidateApiKey = require('./middleware/validateApiKey');
const app = express();
app.use(express.json());


app.get('/public',(req,res)=>{
    res.json({message:'this is apublic route'});

});

app.get('/api/data',ValidateApiKey,(req,res)=>{
    res.json({message:'Access granted',data:[1,2,3]});
});


app.listen(process.env.PORT,()=>{
    console.log(`Server running on port ${process.env.PORT}`)
});
