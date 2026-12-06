import {Router} from "express";
import {Product} from "../models.js";
import {protect,adminOnly,wrap} from "../middleware.js";
const r=Router();
r.get("/",wrap(async(req,res)=>{
  const {search="",category="",sort="newest"}=req.query, filter={};
  if(search) filter.$or=[{name:{$regex:search,$options:"i"}},{description:{$regex:search,$options:"i"}}];
  if(category&&category!=="All") filter.category=category;
  const sorts={newest:{createdAt:-1},priceAsc:{price:1},priceDesc:{price:-1},name:{name:1}};
  res.json({products:await Product.find(filter).sort(sorts[sort]||sorts.newest).limit(100)});
}));
r.get("/:id",wrap(async(req,res)=>{
  const product=await Product.findById(req.params.id);
  if(!product) return res.status(404).json({message:"Product not found"});
  res.json({product});
}));
r.post("/",protect,adminOnly,wrap(async(req,res)=>res.status(201).json({product:await Product.create(req.body)})));
r.put("/:id",protect,adminOnly,wrap(async(req,res)=>{
  const product=await Product.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});
  if(!product) return res.status(404).json({message:"Product not found"});
  res.json({product});
}));
r.delete("/:id",protect,adminOnly,wrap(async(req,res)=>{
  const product=await Product.findByIdAndDelete(req.params.id);
  if(!product) return res.status(404).json({message:"Product not found"});
  res.json({message:"Product deleted"});
}));
export default r;
