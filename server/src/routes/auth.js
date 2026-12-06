import {Router} from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import {User} from "../models.js";
import {protect,wrap} from "../middleware.js";
const r=Router();
const token=u=>jwt.sign({id:u._id},process.env.JWT_SECRET,{expiresIn:"7d"});
const safe=u=>({id:u._id,name:u.name,email:u.email,role:u.role,phone:u.phone,address:u.address});
r.post("/register",wrap(async(req,res)=>{
  const {name,email,password}=req.body;
  if(!name?.trim()||!email?.trim()||!password) return res.status(400).json({message:"Name, email and password are required"});
  if(password.length<8) return res.status(400).json({message:"Password must contain at least 8 characters"});
  const normalized=email.toLowerCase().trim();
  if(await User.exists({email:normalized})) return res.status(409).json({message:"Email already registered"});
  const user=await User.create({name:name.trim(),email:normalized,passwordHash:await bcrypt.hash(password,12)});
  res.status(201).json({token:token(user),user:safe(user)});
}));
r.post("/login",wrap(async(req,res)=>{
  const user=await User.findOne({email:req.body.email?.toLowerCase().trim()}).select("+passwordHash");
  if(!user||!(await bcrypt.compare(req.body.password||"",user.passwordHash))) return res.status(401).json({message:"Invalid email or password"});
  res.json({token:token(user),user:safe(user)});
}));
r.get("/me",protect,(req,res)=>res.json({user:safe(req.user)}));
r.put("/profile",protect,wrap(async(req,res)=>{
  for(const field of ["name","phone","address"]) if(req.body[field]!==undefined) req.user[field]=String(req.body[field]).trim();
  await req.user.save(); res.json({user:safe(req.user)});
}));
export default r;
