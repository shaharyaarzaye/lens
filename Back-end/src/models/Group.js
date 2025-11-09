import mongoose from "mongoose";
const { Schema } = mongoose;

const GroupSchema = new Schema({
    groupName: { type: String, required: true, unique: true },
    printName: { type: String },
    primaryGroup: { type: Boolean },
    saleDiscount :{type : Number, default: 0},
    saleDiscountApplyAll : {type : Boolean, default: false},
    purchaseDiscount: {type : Number, default: 0},
    hsnCode: { type: String},
    hsnApplyAll: { type: Boolean, default: false },
    loyaltyPoint: { type: Number, default: 0 },
    loyaltyApplyAll: { type: Boolean, default: false },
    textCategory1: { type: String },
    textCategory1ApplyAll: { type: Boolean, default: false },
    codeg1Limit: { type: Number, default: 0 },
    taxCategory2: { type: String },
    appliedTaxDate: { type: Date },
    alertNegativeQty: { type: Boolean, default: false },
    restrictNegativeQty: { type: Boolean, default: false },
})

export default mongoose.model("Group", GroupSchema);