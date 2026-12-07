import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";
import { uploadOnCloudinary,
    deleteFromCloudinary
 } from "../utils/cloudinary.js";
import jwt from "jsonwebtoken";
const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
};
const registerUser = async (req, res) => {
   //console.log(req.body);
 const{fullName,username,email,password}=req.body;
  if(!fullName || !username || !email || !password){
    return res.status(400).json({
        success: false,
        message: "All fields are required"
    });
  }

  console.log("Validation Passed ✅");
  const existedUser=await User.findOne({
    $or:[{email},{username}] //does this email or username already exist in the database
  })

  if(existedUser){
    return res.status(409).json({
        success: false,
        message: "User already exists"
    });
  }
  const hashedPassword = await bcrypt.hash(password, 10); //bcrypt.hash =>Take this password and convert it into a secure hash."
   const user=await User.create({
    fullName,
     username,
     email,
     password: hashedPassword,
  })
    res.status(201).json({
        
        message: "User registered successfully",
      
    });

  }
  const loginUser=async(req,res)=>{
    const {email,password}=req.body;
    if(!email || !password){
        return res.status(400).json({
            message: "All fields are required"
        });
    }

const user =await User.findOne({email});
if(!user){
    return res.status(404).json({
        message: "User does not exist"
    });
}

const isPasswordCorrect=await 
bcrypt.compare(password,user.password);
console.log(isPasswordCorrect);
if(!isPasswordCorrect){
    return res.status(401).json({
        message: "Invalid credentials"
    });
}
const accessToken=user.generateAccessToken();
const refreshToken=user.generateRefreshToken();
user.refreshToken=refreshToken;
await user.save({  //you're only updating the refresh token. so thats why i wrote this 
    validateBeforeSave: false
});

const options = cookieOptions;
return res.
cookie("refreshToken", refreshToken, options)
.cookie("accessToken", accessToken, options)
.status(200).json({
    message: "User logged in successfully",
    
});

  
  }  
// login user ends
const getCurrentUser=async(req,res)=>{
  return res.status(200).json({
    message: "Current user fetched successfully",
    user:req.user
  });
}

const logoutUser = async (req, res) => {

    const updatedUser = await User.findByIdAndUpdate(
        req.user._id,
        {
            $set: {
                refreshToken: ""
            }
        },
        {
            returnDocument: "after"
        }
    );

    console.log(updatedUser);

   const options = cookieOptions;

    return res
        .clearCookie("refreshToken", options)
        .clearCookie("accessToken", options)
        .status(200)
        .json({
        
            message: "User logged out successfully"
        });

};
const refreshAccessToken =async(req,res)=>{
try {
        const incomingRefreshToken=req.cookies?.refreshToken
        || req.body.refreshToken;
        if(!incomingRefreshToken){
            return res.status(401).json({
                message: "Unauthorized request"
            });
        }
        const decodedToken=jwt.verify(incomingRefreshToken,process.env.REFRESH_TOKEN_SECRET);
        const user=await User.findById(decodedToken._id);
        if(!user){
            return res.status(404).json({
                message: "Invalid refresh token"
            });
        }
       if(incomingRefreshToken !==user.refreshToken){
        return res.status(401).json({
            message: "Refresh Token is invalid"
        });
    
       }
    const accessToken=user.generateAccessToken();
    const refreshToken=user.generateRefreshToken();
    user.refreshToken=refreshToken;
    await user.save({  //you're only updating the refresh token. so thats why i wrote this 
        validateBeforeSave: false
    });
    const options = cookieOptions;
    return res
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .status(200)
        .json({
            success: true,
            message: " Tokens refreshed successfully"
        });
} catch (error) {
     return res.status(401).json({
            message: error.message
        });
}

}
const changeCurrentPassword=async(req,res)=>{
try {
    
        const { oldPassword, newPassword } = req.body;
        if(!oldPassword || !newPassword){
            return res.status(400).json({
                message: "Old password and new password are required"
            });
        }
        if(oldPassword===newPassword){
            return res.status(400).json({
                message: "New password cannot be same as old password"
            });
        }
        const user=await User.findById(req.user._id);
        if(!user){
            return res.status(404).json({
                message: "User not found"
            });
        }
        const isPasswordCorrect=await user.isPasswordCorrect(oldPassword);
        if(!isPasswordCorrect) {
            return res.status(400).json({
                message: "Old password is incorrect"
            });
        }
        const hashedPassword=await bcrypt.hash(newPassword,10);
        user.password=hashedPassword;
        await user.save();
        return res.status(200).json({
            message: "Password changed successfully"
        });
    
    }catch (error) {
    // Handle error
      return res.status(500).json({
            
            message: error.message
        });
    
 }
};
const updateAccount=async(req,res)=>{
 try {
       const { fullName, email,username } = req.body;
   if(!fullName || !email || !username){
       return res.status(400).json({
           message: "Full name and email,username are required"
       });
   }
   //duplicate email check :
       const existedUser=await User.findOne({
       email,
       _id:{
           $ne:req.user._id //this means find a user with this email but not the current user
       }
   })
   if(existedUser){
       return res.status(409).json({
           message: "Email already in use"
       });
   }
    const user= await User.findByIdAndUpdate( 
       req.user._id,
       {
           $set:{
               fullName,
               email,
                username
           }
       },{
           returnDocument:"after",
       }
   )
   if(!user){
       return res.status(404).json({
           message: "User not found"
       });
   }
   return res.status(200).json({
       message: "Account updated successfully",
       user
   });
 } catch (error) {
     return res.status(500).json({
        success: false,
        message: error.message
    });
 }
}
const updateAvatar=async(req,res)=>{
try {
    
        if(!req.file) {
            return res.status(400).json({
                message: "Avatar is  required"
            });
        }
    const avatarLocalPath=req.file?.path;
    const avatar = await uploadOnCloudinary(avatarLocalPath);
    if(!avatar){
        return res.status(500).json({
            message: "Failed to upload avatar"
        });
    }
    const avatarUrl = avatar.secure_url;
    const avatarPublicId = avatar.public_id;
    const user=await User.findByIdAndUpdate(
        req.user._id,
        {
            $set:{
    avatar:avatarUrl,
    avatarPublicId
            }
        },{
            returnDocument:"after"
        }
    )
    if(!user){
        return res.status(404).json({
            message: "User not found"
        });
    }
    return res.status(200).json({
        message: "Avatar updated successfully",
        user
    }
    )
} catch (error) {
    return res.status(500).json({
        message: error.message
    });
}
}
const getProfile=async(req,res)=>{

return res.status(200).json({
    user: req.user,
    message: "Profile fetched successfully"
})

}
const removeAvatar=async(req,res)=>{
try {
    const user=await User.findById(req.user._id);
    if(!user){
        return res.status(404).json({
            message: "User not found"
        });
    }
    const avatarPublicId=user.avatarPublicId;
    if(!avatarPublicId){
        return res.status(400).json({
            message: "No avatar to remove"
        });
    }
    await deleteFromCloudinary(avatarPublicId);
     const updatedUser=await User.findByIdAndUpdate(
            req.user._id,
            {
                $set:{
        avatar:"",
        avatarPublicId:""
                }
            },{
                returnDocument:"after"
            }
        )
    
    if(!updatedUser){
        return res.status(404).json({
            message: "User not found"
        });
    }
    return res.status(200).json({
        message: "Avatar removed successfully",
        user: updatedUser
    })
} catch (error) {
    return res.status(500).json({
        message: error.message
    });
}
}
export { registerUser ,
     loginUser ,
      getCurrentUser , 
      logoutUser, 
      refreshAccessToken,
      changeCurrentPassword ,
        updateAccount,
        updateAvatar,
        getProfile,
        removeAvatar
        
};