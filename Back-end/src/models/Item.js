import mongoose from "mongoose";
import Group from "./Group.js";
const { Schema } = mongoose;

const ProductSchema = new Schema({
    itemName: {type: String, required: true, unique: true },
    alias: String,
    printName: String,
    groupName: String,
    unit: String,
    altUnit: String,
    description: String,
    taxSetting: String,
    openingStockQty: Number,
    openingStockValue: Number,
    purchasePrice: Number,
    saleProfit: Number,
    salePrice: Number,
    mrpPrice: Number,
    saleDiscount: Number,
    purchaseDiscount: Number,
    minSalePrice: Number,
    hsnCode: String,
    barcode: String,
    stockable: Boolean,
    godown: String,
    loyaltyPoints: Number,
    refAmn: Number,
    refAmntIndia: Number,
    forLensProduct: Boolean,
    typeOfsupply :  String ,
    location : String ,
    boxNo : String 
})

export default mongoose.model("Item", ProductSchema);