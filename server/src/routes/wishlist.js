import {Router} from "express";
import {Wishlist,Product} from "../models.js";
import {protect,wrap} from "../middleware.js";
const r=Router(); r.use(protect);
r.get("/",wrap(async(req,res)=>{const wishlist=await Wishlist.findOne({user:req.user._id}).populate("products");res.json({wishlist:wishlist||{products:[]}})}));
r.post("/:productId",wrap(async(req,res)=>{
  if(!await Product.exists({_id:req.params.productId})) return res.status(404).json({message:"Product not found"});
  let w=await Wishlist.findOne({user:req.user._id})||await Wishlist.create({user:req.user._id,products:[]});
  if(!w.products.some(x=>x.toString()===req.params.productId)) w.products.push(req.params.productId);
  await w.save(); await w.populate("products"); res.json({wishlist:w});
}));
r.delete("/:productId",wrap(async(req,res)=>{
  const w=await Wishlist.findOne({user:req.user._id});
  if(!w) return res.json({wishlist:{products:[]}});
  w.products=w.products.filter(x=>x.toString()!==req.params.productId);
  await w.save(); await w.populate("products"); res.json({wishlist:w});
}));
export default r;
