require('dotenv').config()

const express = require('express')

const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/login',(req,res)=>{
    res.send('welcome to login page')
})
app.get('/about',(req,res)=>{
    res.send(`<h1>This is my website's About page.</h1>`)
})
app.get('/youtube',(req,res)=>{
res.send("<h1>This is my yt channel page.</h1>")
})
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
