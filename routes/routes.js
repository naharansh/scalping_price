const express=require('express')
const {Chat}=require('../controllers/controllers')
const routers=express.Router()
routers.post('/chat',Chat)
module.exports=routers