const express = require('express')
const app = express()
const cors = require('cors')
const port = process.env.PORT || 5000

// middlewares
app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
    res.send('Hello world!')
})
const users = [
    { id: '1', name: 'Shanto', email: 'shanto@gmail.com' },
    { id: '2', name: 'Rahim', email: 'rahim@gmail.com' },
    { id: '3', name: 'Karim', email: 'karim@gmail.com' },
    { id: '4', name: 'Nusrat', email: 'nusrat@gmail.com' },
    { id: '5', name: 'Sadia', email: 'sadia@gmail.com' },
    { id: '6', name: 'Tanvir', email: 'tanvir@gmail.com' },
    { id: '7', name: 'Fahim', email: 'fahim@gmail.com' },
    { id: '8', name: 'Ayesha', email: 'ayesha@gmail.com' },
    { id: '9', name: 'Rifat', email: 'rifat@gmail.com' },
    { id: '10', name: 'Mim', email: 'mim@gmail.com' },
];

app.get('/user', (req, res) => {
    res.send(users)
})
app.post('/user', (req, res) => {
    console.log('Data in req :', req.body)
    const newUser=req.body;
    newUser.id=users.length+1;
    users.push(newUser)
    res.send({success:true,data:newUser, message:'New User Added successful'})
})

app.get('/product', (req, res) => {
    res.send('Product server is here')
})

app.listen(port, () => {
    console.log(`port server is ${port}`)
})