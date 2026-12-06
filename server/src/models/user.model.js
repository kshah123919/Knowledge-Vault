import mongoose, {Schema} from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
const userschema=new Schema({
fullName:{
    type:String,
    required:true,
    trim: true,
    
},
username:{
    type:String,
    required:true,
    unique: true,
    trim: true,
    lowercase: true,

},
email:{
    type:String,
    required:true,
    unique:true,
    lowercase: true,
    trim: true
},
password:{
     type: String,
    required: [true, 'Password is required']
},
avatar:{
     type: String, // cloudinary url
    // required: true,
     default: ""
},
avatarPublicId: {
    type: String,
    default: ""
},
refreshToken: {
    type: String
}

},{
    timestamps:true //by writing this we can get createdAt and updatedAt fields automatically
})
userschema.methods.generateAccessToken=function(){
return jwt.sign(
    {
        _id:this._id,
        email:this.email,
        username:this.username,
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
        expiresIn: process.env.ACCESS_TOKEN_EXPIRY
    }
)
}
userschema.methods.generateRefreshToken=function(){
    return jwt.sign(
        {
            _id:this._id,
            email:this.email,
            username:this.username,
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
    )
}
userschema.methods.isPasswordCorrect=async function(password){
    return await bcrypt.compare(password, this.password);
}
export const User = mongoose.model('User', userschema);