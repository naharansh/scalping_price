const express=require('express')
require('dotenv').config({path:'./config/config.env'})
const app=express()
const routes=require('./routes/routes')
app.use(express.json())
app.use('/api/v1',routes)

app.listen(process.env.PORT,()=>console.log(`Server running on port ${process.env.PORT}`))