import mongoose from "mongoose";
const {Schema, model} = mongoose;
export const User = model("User", new Schema({
  name:{type:String,required:true,trim:true,maxlength:80},
  email:{type:String,required:true,unique:true,lowercase:true,trim:true},
  passwordHash:{type:String,required:true,select:false},
  role:{type:String,enum:["customer","admin"],default:"customer"},
  phone:{type:String,default:""}, address:{type:String,default:""}
},{timestamps:true}));
export const Product = model("Product", new Schema({
  name:{type:String,required:true,trim:true,maxlength:120},
  description:{type:String,required:true,maxlength:2000},
  price:{type:Number,required:true,min:0}, category:{type:String,required:true,trim:true},
  image:{type:String,default:"https://placehold.co/600x450?text=ShopSphere"},
  stock:{type:Number,required:true,min:0,default:0}, featured:{type:Boolean,default:false}
},{timestamps:true}));
export const Cart = model("Cart", new Schema({
  user:{type:Schema.Types.ObjectId,ref:"User",unique:true,required:true},
  items:[{product:{type:Schema.Types.ObjectId,ref:"Product",required:true},quantity:{type:Number,min:1,default:1}}]
},{timestamps:true}));
export const Wishlist = model("Wishlist", new Schema({
  user:{type:Schema.Types.ObjectId,ref:"User",unique:true,required:true},
  products:[{type:Schema.Types.ObjectId,ref:"Product"}]
},{timestamps:true}));
export const Order = model("Order", new Schema({
  user:{type:Schema.Types.ObjectId,ref:"User",required:true},
  items:[{product:Schema.Types.ObjectId,name:String,image:String,price:Number,quantity:Number}],
  shippingAddress:{type:String,required:true},
  total:{type:Number,required:true,min:0},
  paymentMethod:{type:String,default:"mock"},
  paymentStatus:{type:String,enum:["paid","pending","failed"],default:"paid"},
  status:{type:String,enum:["Placed","Confirmed","Shipped","Delivered","Cancelled"],default:"Placed"}
},{timestamps:true}));
