const express = require('express')
const bodyParser = require('body-parser')
const user = require('./user')
const cors = require('cors')
const app = express()
const port = 3000

const corsOptions = {
    origin: 'http://localhost:4200',
    methods: 'GET, POST, PUT, DELETE',
    allowHeaders: ['Content-Type', 'authorization'],
    optionsSuccessStatus: 200 // some legacy browsers (IE11, various SmartTVs) choke on 204
}

app.use(cors(corsOptions))

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended: true}))
app.use('/user', user)

const connection = require('./mysql')
require('dotenv').config()
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

app.get('/', (req, res) => {
    res.send('BACKEND IS WORKING!')
})
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})

module.exports = app;