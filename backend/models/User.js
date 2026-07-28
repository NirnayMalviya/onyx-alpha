const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  name:     { type:String, required:true, trim:true },
  email:    { type:String, required:true, unique:true, lowercase:true, trim:true },
  password: { type:String, required:true, minlength:6 },
  role:     { type:String, enum:['user','admin','superadmin'], default:'user' },
  age:      { type:Number, min:10, max:100 },
  gender:   { type:String, enum:['Male','Female'], default:'Male' },
  weight:   { type:Number },
  height:   { type:Number },
  goal:     { type:String, enum:['lose','muscle','maintain'], default:'muscle' },
  calorieGoal:   { type:Number, default:650 },
  activityLevel: { type:String, default:'Moderate' },
  plan:     { type:String, enum:['free','pro','elite'], default:'free' },
  gymPlan:  { type:String, enum:['none','strength','cardio','elite'], default:'none' },
  planExpiry:    { type:Date },
  gymExpiry:     { type:Date },
  razorpayCustomerId: { type:String },
  lastPaymentId:      { type:String },
  onboardingDone: { type:Boolean, default:false },
  status:   { type:String, enum:['active','inactive','banned'], default:'active' },
  lastLogin:{ type:Date },
}, { timestamps:true });

UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});
UserSchema.methods.comparePassword = async function(c) { return bcrypt.compare(c, this.password); };
UserSchema.methods.toJSON = function() { const o=this.toObject(); delete o.password; return o; };

module.exports = mongoose.model('User', UserSchema);
