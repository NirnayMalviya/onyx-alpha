const mongoose = require('mongoose');
const GymSchema = new mongoose.Schema({
  user:       { type:mongoose.Schema.Types.ObjectId, ref:'User', required:true, unique:true },
  plan:       { type:String, enum:['strength','cardio','elite'], required:true },
  startDate:  { type:Date, default:Date.now },
  expiryDate: { type:Date, required:true },
  paymentId:  { type:String },
  amount:     { type:Number },
  status:     { type:String, enum:['active','expired','cancelled'], default:'active' },
}, { timestamps:true });
module.exports = mongoose.model('GymMembership', GymSchema);
