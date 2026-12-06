import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

const verifyJWT=async(req,res,next)=>{ //next means go to next step
    try {
        const token=req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ","");
        console.log("Authorization Header:", req.header("Authorization"));
        console.log("Token:", token);
        if(!token){
            return res.status(401).json({
                message: "Unauthorized Request"
            });
        }
const decodedToken = jwt.verify(
    token,
    process.env.ACCESS_TOKEN_SECRET
);

const user=await User.findById(decodedToken._id).select("-password");
if(!user){
    return res.status(401).json({
        message: "Invalid Access Token"
    });
}
       req.user=user;
        next()
    } catch (error) {
        return res.status(401).json({
         
            message: error?.message || "Invalid Access Token"
        });
    }
}

export {verifyJWT};