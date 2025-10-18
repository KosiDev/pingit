require('dotenv').config()

const express = require('express')
const app = express()

const port = process.env.PORT || 3000

const cors = require('cors')

const mongoose = require('mongoose')
const ping = require('./services/ping')


app.use(cors({
    origin: ['http://localhost:3000']
}))
app.use(express.json())

app.set('view engine', 'ejs')
app.set('views', 'views')

app.use(express.static("public"))

const userMiddleWares = require('./middlewares/users')
const User = require('./models/user');

app.get('/',(req, res)=>{
    return res.render("index")
})

app.get('/api/users', async(req, res)=>{
    const users = await User.find()
    return res.status(201).json({
        success: true,
        users
    })
})

app.post('/api/users', async(req, res) => {
    const {username, email, url} = req.body

    if(!username && !email && !url){
        return res.status(401).json({
            success: false,
            msg: 'username, email and url are required'
        })
    }
    
    const userExists = await User.findOne({email}) || await User.findOne({username})

    if(userExists){
        return res.status(401).json({
            success: false,
            msg: 'user already exists'
        })
    }
    try{
        const user = await User.create({username, email, url})

        return res.status(201).json({
            success: true,
            msg: `User: ${user.username} created successfully!`
        })
    }catch(err){
        return res.status(401).json({
            success: false,
            msg: err
        })
    }
    
})

app.get('/api/users/:id',userMiddleWares.verifyUserByID,async(req, res)=>{
    const user = await User.findOne({_id:req.user})

    return res.status(200).json({
        user
    })
})

app.patch('/api/users/:id',userMiddleWares.verifyUserByID,async(req, res) => {
    const {url} = req.body;

    if(!url){
        return res.status(401).json({
            success: false,
            msg: 'url is required'
        })
    }

    await User.updateOne({_id: req.user},{$set: {url}})

    res.status(201).json({
        success: true,
        msg: `url updated successfully`
    })
})

app.delete('/api/users/:id', userMiddleWares.verifyUserByID, async(req, res) => {
    await User.deleteOne({_id: req.user})

    return res.json(`User with Id ${req.user} has been deleted successfully`)
})
app.all(/(.*)/,(req, res)=>{
    return res.status(404).json({
        success: false,
        msg: 'Resource not found'
    })
})

mongoose.connect(process.env.DATABASE_URL).then(()=>{
    console.log(`Connected to Database successfully`)
    app.listen(port, (err) => {
        if(err) throw new Error(err, 'Unable to start server')
        console.log(`Server is listening on port: ${port}`)
    
        return
    })
}).catch(err => {
    console.log(err)
}).then(()=>{
    setInterval(()=>ping.watcher(), 1000*60*2)
})