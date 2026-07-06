const mongoose=require("mongoose");
// mongoose.connect("mongodb+srv://ishita_2702:<sham2412lal>@cluster0.6fqzsfl.mongodb.net/
// ");
const userschema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },  
    email:{
        type:String,
        required:true,  
        unique:true,
    },       
    password:{
    type:String,
    required:true,
},
});
modules.exports=mongoose.model("user",userSchema);   