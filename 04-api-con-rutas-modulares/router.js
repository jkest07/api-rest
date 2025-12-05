const express=require('express');
const r=express.Router();
r.get('/saludo',(req,res)=>res.json({msg:"Hola desde router"}));
module.exports=r;