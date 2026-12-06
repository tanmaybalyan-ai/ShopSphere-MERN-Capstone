import dotenv from "dotenv"; dotenv.config();
import mongoose from "mongoose";
import {Product} from "./models.js";
const products=[
{name:"Studio Wireless Headphones",category:"Electronics",price:4299,stock:18,featured:true,image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",description:"Immersive sound, all-day comfort and a considered everyday design."},
{name:"Everyday Carry Backpack",category:"Fashion",price:2899,stock:25,image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",description:"A versatile backpack with smart storage and a durable minimal silhouette."},
{name:"Ceramic Pour-over Set",category:"Home",price:1799,stock:30,image:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85",description:"A simple coffee set for your morning ritual."},
{name:"Classic Analog Watch",category:"Accessories",price:5299,stock:12,image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",description:"A timeless dial with refined everyday details."},
{name:"Sculpt Desk Lamp",category:"Home",price:2399,stock:14,image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",description:"Warm focused lighting in a sculptural form."},
{name:"Minimal Running Shoes",category:"Fashion",price:3599,stock:20,image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",description:"Lightweight comfort for daily movement."}
];
try{await mongoose.connect(process.env.MONGO_URI);await Product.deleteMany({});await Product.insertMany(products);console.log("Seed products inserted");}
catch(e){console.error(e.message);process.exitCode=1;}
finally{await mongoose.disconnect();}
