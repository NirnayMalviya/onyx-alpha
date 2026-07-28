const mongoose = require('mongoose');
const PredictionSchema = new mongoose.Schema({
  user:      { type:mongoose.Schema.Types.ObjectId, ref:'User', required:true },
  activity:  { type:String, required:true },
  duration:  { type:Number, required:true },
  age:       { type:Number },
  gender:    { type:String },
  weight:    { type:Number },
  height:    { type:Number },
  heartRate: { type:Number },
  bodyTemp:  { type:Number },
  calories:  { type:Number, required:true },
  bmi:       { type:Number },
  tdee:      { type:Number },
  maintenanceCal: { type:Number },
  deficitCal:     { type:Number },
  surplusCal:     { type:Number },
  fitnessGoal:    { type:String },
  activityLevel:  { type:String },
}, { timestamps:true });
module.exports = mongoose.model('Prediction', PredictionSchema);
