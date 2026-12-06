import {Router} from "express";
import {Product,Order,User} from "../models.js";
import {protect,adminOnly,wrap} from "../middleware.js";
const r=Router();
r.get("/stats",protect,adminOnly,wrap(async(req,res)=>{
  const [products,customers,orders,revenue]=await Promise.all([
    Product.countDocuments(),User.countDocuments({role:"customer"}),Order.countDocuments(),
    Order.aggregate([{$match:{paymentStatus:"paid"}},{$group:{_id:null,total:{$sum:"$total"}}}])
  ]);
  res.json({products,customers,orders,revenue:revenue[0]?.total||0});
}));
export default r;
