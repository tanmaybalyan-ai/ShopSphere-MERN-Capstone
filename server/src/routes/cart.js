import {Router} from "express";
import {Cart,Product} from "../models.js";
import {protect,wrap} from "../middleware.js";
const r=Router(); r.use(protect);
r.get("/",wrap(async(req,res)=>{const cart=await Cart.findOne({user:req.user._id}).populate("items.product");res.json({cart:cart||{items:[]}})}));
r.post("/",wrap(async(req,res)=>{
  const {productId}=req.body, quantity=Number(req.body.quantity||1);
  if(!Number.isInteger(quantity)||quantity<1||quantity>20) return res.status(400).json({message:"Quantity must be 1–20"});
  const product=await Product.findById(productId);
  if(!product) return res.status(404).json({message:"Product not found"});
  let cart=await Cart.findOne({user:req.user._id})||await Cart.create({user:req.user._id,items:[]});
  const item=cart.items.find(x=>x.product.toString()===productId);
  const next=(item?.quantity||0)+quantity;
  if(next>product.stock) return res.status(400).json({message:"Not enough stock"});
  if(item) item.quantity=next; else cart.items.push({product:productId,quantity});
  await cart.save(); await cart.populate("items.product"); res.json({cart});
}));
r.patch("/:productId",wrap(async(req,res)=>{
  const quantity=Number(req.body.quantity);
  if(!Number.isInteger(quantity)||quantity<1||quantity>20) return res.status(400).json({message:"Invalid quantity"});
  const product=await Product.findById(req.params.productId);
  if(!product||product.stock<quantity) return res.status(400).json({message:"Insufficient stock"});
  const cart=await Cart.findOne({user:req.user._id});
  const item=cart?.items.find(x=>x.product.toString()===req.params.productId);
  if(!item) return res.status(404).json({message:"Cart item not found"});
  item.quantity=quantity; await cart.save(); await cart.populate("items.product"); res.json({cart});
}));
r.delete("/:productId",wrap(async(req,res)=>{
  const cart=await Cart.findOne({user:req.user._id});
  if(!cart) return res.status(404).json({message:"Cart not found"});
  cart.items=cart.items.filter(x=>x.product.toString()!==req.params.productId);
  await cart.save(); await cart.populate("items.product"); res.json({cart});
}));
export default r;
