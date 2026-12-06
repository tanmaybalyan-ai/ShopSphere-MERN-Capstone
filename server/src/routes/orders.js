import {Router} from "express";
import {Order,Cart,Product} from "../models.js";
import {protect,adminOnly,wrap} from "../middleware.js";
const r=Router();
r.post("/",protect,wrap(async(req,res)=>{
  const address=req.body.shippingAddress?.trim();
  if(!address) return res.status(400).json({message:"Shipping address is required"});
  const cart=await Cart.findOne({user:req.user._id}).populate("items.product");
  if(!cart?.items.length) return res.status(400).json({message:"Cart is empty"});
  const lines=[]; let total=0;
  for(const item of cart.items){
    const p=await Product.findById(item.product._id);
    if(!p||p.stock<item.quantity) return res.status(409).json({message:`${item.product.name} has insufficient stock`});
    p.stock-=item.quantity; await p.save();
    lines.push({product:p._id,name:p.name,image:p.image,price:p.price,quantity:item.quantity});
    total+=p.price*item.quantity;
  }
  const order=await Order.create({user:req.user._id,items:lines,shippingAddress:address,total:Number(total.toFixed(2)),paymentMethod:"mock",paymentStatus:"paid"});
  cart.items=[]; await cart.save();
  res.status(201).json({order,message:"Demo payment successful. No real payment was collected."});
}));
r.get("/my",protect,wrap(async(req,res)=>res.json({orders:await Order.find({user:req.user._id}).sort({createdAt:-1})})));
r.get("/",protect,adminOnly,wrap(async(req,res)=>res.json({orders:await Order.find().populate("user","name email").sort({createdAt:-1})})));
r.patch("/:id/status",protect,adminOnly,wrap(async(req,res)=>{
  const allowed=["Confirmed","Shipped","Delivered","Cancelled"];
  if(!allowed.includes(req.body.status)) return res.status(400).json({message:"Invalid status"});
  const order=await Order.findByIdAndUpdate(req.params.id,{status:req.body.status},{new:true,runValidators:true});
  if(!order) return res.status(404).json({message:"Order not found"});
  res.json({order});
}));
export default r;
