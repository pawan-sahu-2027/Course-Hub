import { response } from "express";
import User from "../models/User.model.js"; 
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/generateToken.js";
// import { upLoadMedia , deleteMediaFromCloudinary } from "../utils/cloudinary.js";
import { uploadMedia , deleteMediaFromCloudinary } from "../utils/cloudinary.js";


export const register = async (req , res) =>{
    try {
        const {name, email , password } = req.body;
       if (!name || !email || !password){
        return res.status(400).json({success:false, message:"All fields are reqiered"})
       }
       const user = await User.findOne({email});
       if (user){
        return res.status(409).json({success:false, message:"user already exists"

        })
       }
       const hashedPassword = await bcrypt.hash(password ,10);
       await User.create({name, email,password: hashedPassword

       });
       return res.status(201).json({
        success:true ,
         message:"user created success fully"
        })
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"falied to rigiister user"
        })
    }
}

export const Login = async (req , res) =>{
    try {
        const {email , password } = req.body;
        if (!email || !password){
            return res.status(400).json({success:false , message:"All fields are required"})
        }

        const user = await User.findOne({email});
          if (!user ){
            return res.status(401).json({
                 success:false 
                , message:"Invalid username or password"})
           }
        const isPasswordIsValid = await bcrypt.compare(password , user.password);
           if ( !isPasswordIsValid){
            return res.status(401).json({
                 success:false 
                , message:"Invalid username or password"})
           }

           generateToken (res , user , `Wellcome back ${user.name}  `)

           return res.status(200).json({success:true, message:"user Loggin sccessfully"})

    }
    catch(error){
        return res.status(500).json({
            success:false , 
            message:"failed to login user"})
    }
}

export const logout = async (req , res) =>{

   try{
      res.cookie("token","",{maxAge:0});

    return res.status(200).json({
        success:true , 
        message:"user logged out successfully"
    })
         
   }
   catch(error){
         return res.status(500).json({
            success:false , 
            message:"failed to logout user"})
   }
}

export const getUserProfile = async (req , res) =>{

    try{

        const user = await User.findOne({ _id: req.id }).select("-password ");

         if (!user){
            return res.status(404).json({
                success:false,
                message:"user not found"
            });
         }
        return res.status(200).json({
            success:true,
            user,
            message:"user profile fetched successfully"
        })
    }
    catch(error){
         return res.status(500).json({
            success:false , 
            message:"failed to get user profile"})
    }   
}

export const updateProfile = async(req , res) => {
 

     try{
         const userId = req.id;
         const {name} = req.body;
         const profilePhoto = req.file;
            //  console.log("File received:", req.file);
         const  user = await User.findById(userId);

         if (!user){
            return res.status(404).json({
                success:false,
                message:"user not found"
            })
         }
        //  extract public id of the old image fom the url is it exists;

        if (user.photoUrl){
            const publicId = user.photoUrl.split("/").pop().split(".")[0]; // extract public id
            deleteMediaFromCloudinary(publicId);
        }
    //      let cloudResponse;
    // try {
    //   cloudResponse = await upLoadMedia(profilePhoto.path);
    //   console.log("Cloudinary Response:", cloudResponse);
    // } catch (err) {
    //   console.log("Cloudinary Upload Error:", err);
    //   return res.status(500).json({
    //     success: false,
    //     message: "Cloudinary upload failed",
    //     error: err.message,
    //   });
    // }

        // upload new profile photo to cloudinary
        const  cloudResponse = await uploadMedia(profilePhoto.path);
        const   photoUrl = cloudResponse.secure_url;

        const updateData = {name , photoUrl};
        const updatedUser = await User.findByIdAndUpdate(userId , updateData , {new:true}).select("-password");
        return res.status(200).json({
            success:true,
            updatedUser,
            message:"user profile updated successfully"
        })
         
     }
     catch(error){
         return res.status(500).json({
            success:false,
            message:"failed to update user profile"
         })
     }
}