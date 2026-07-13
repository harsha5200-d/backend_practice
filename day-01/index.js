const express = require("express")

const app = express()

app.get('/',(req,res)=>{
    res.send("sir thanks you")
})

app.get('/arun',(req,res)=>{
    res.send('worst ga ')
})

app.post('/contact',(res,req)=>{
    const information = req.body;

    console.log(information);
    res.status(200).send(`hello ${information}` )
})


const port= 3000;

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});