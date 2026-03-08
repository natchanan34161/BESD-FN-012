const express = require('express')
const router = express.Router()
const connection = require('./mysql')
const e = require('express')
const path = require('path')
const fs = require('fs')
const bcrypt = require('bcrypt')
require('dotenv').config()
const { error } = require('console')

// Create New BY Signup
router.post('/signup', async (req, res) => {
    const userBody = req.body;
    if (!userBody.userPassword) {
        return res.status(400).json({ msg: 'Password is required' });
    }

    // เข้ารหัส
    const password = userBody.userPassword
    const SECRET = process.env.SECRET
    try {
        const salt = await bcrypt.genSalt(10)
        const hashNewPassword = await bcrypt.hash(password + SECRET, salt)

        const sqlText = 'INSERT INTO `user` (`userEmail`, `userPassword`, `userFirstName`, `userLastName`, `userTel`, `dateOfBirth`) VALUES (?, ?, ?, ?, ?, ?)'
        
        connection.query(sqlText, [userBody.userEmail, hashNewPassword, userBody.userFirstName, userBody.userLastName, userBody.userTel, userBody.dateOfBirth], (err, result) => {
            if (!err) {
                res.status(201).json({ msg: 'Insert OK' })
            } else {
                res.status(500).json({ msg: err })
            }
        });
    } catch (error) {
        res.status(500).json({ msg: 'Hashing error' })
    }
})

// Get ข้อมูล user ทั้งหมดโดยไม่ส่ง password
router.get('/', (req, res) => {
    const sqlText = 'SELECT `userEmail`, `userFirstName`, `userLastName`, `userTel`, `dateOfBirth` FROM `user`'
    connection.query(sqlText, (err, results) => {
        if (err) {
            console.error('Error :', err)
            return res.status(500).json({ msg: 'Server Error', error: err })
        }
        res.status(200).json(results)
    })
})

module.exports = router