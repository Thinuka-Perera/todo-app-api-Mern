const mongoose = require('mongoose');
const TodoSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    },
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    isCompleted:{
        type:Boolean,
        default:false
    },
    dueDate:{
        type:Date
    }

},{timestamps:true});


//User is a table name and UserSchema is a reference
module.exports = mongoose.model("User",TodoSchema);