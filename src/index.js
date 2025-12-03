const express=require('express');

const app=express()

app.get('/',(req,res)=>{
  res.send('hello world')
})

app.get('/ping',(req,res)=>{
  res.send('PONG')
})

app.use(express.static(__dirname='./public'))

app.listen(8080)