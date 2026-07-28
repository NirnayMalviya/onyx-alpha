const mongoose = require('mongoose');
const WorkoutSchema = new mongoose.Schema({
  name:       { type:String, required:true },
  level:      { type:String, enum:['Beginner','Intermediate','Advanced'], required:true },
  category:   { type:String, enum:['Strength','Cardio','Flexibility','HIIT'], required:true },
  days:       { type:Number, min:1, max:7 },
  exercises:  [{ name:String, sets:Number, reps:String, rest:String }],
  createdBy:  { type:mongoose.Schema.Types.ObjectId, ref:'User' },
  assignedTo: [{ type:mongoose.Schema.Types.ObjectId, ref:'User' }],
  active:     { type:Boolean, default:true },
}, { timestamps:true });
module.exports = mongoose.model('WorkoutPlan', WorkoutSchema);
