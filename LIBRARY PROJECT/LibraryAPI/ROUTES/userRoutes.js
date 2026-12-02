const express = require("express");
const router = express.Router();

const { body } = require("express-validator");
const validate = require("../MIDDLEWARE/validate");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../MODELS/User");


// ==========================
// REGISTER USER
// ==========================

router.post(
"/",
[
    body("name")
        .notEmpty()
        .withMessage("Name is required"),

    body("email")
        .isEmail()
        .withMessage("Enter a valid email"),

    body("password")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters")
],
validate,

async (req, res) => {

    try {

        // Check existing user
        const existingUser = await User.findOne({
            email: req.body.email
        });


        if(existingUser){

            return res.status(400).json({
                message:"Email already exists"
            });

        }


        // Hash password
        const hashedPassword = await bcrypt.hash(
            req.body.password,
            10
        );


        const user = new User({

            name: req.body.name,

            email: req.body.email,

            password: hashedPassword

        });


        await user.save();


        res.status(201).json({

            message:"User Registered Successfully",

            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }

        });


    } catch(error){

        res.status(500).json({
            message:error.message
        });

    }

});




// ==========================
// LOGIN USER
// ==========================

router.post("/login", async(req,res)=>{


    try{


        const user = await User.findOne({
            email:req.body.email
        });



        if(!user){

            return res.status(400).json({
                message:"User not found"
            });

        }



        const passwordMatch = await bcrypt.compare(

            req.body.password,

            user.password

        );



        if(!passwordMatch){

            return res.status(400).json({

                message:"Invalid password"

            });

        }



        const token = jwt.sign(

            {
                id:user._id,
                email:user.email
            },

            "secretkey",

            {
                expiresIn:"1h"
            }

        );



        res.json({

            message:"Login successful",

            token:token

        });



    }catch(error){


        res.status(500).json({

            message:error.message

        });


    }


});




// ==========================
// GET ALL USERS
// ==========================

router.get("/", async(req,res)=>{


    try{

        const users = await User.find()
        .select("-password");


        res.json(users);


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }


});




// ==========================
// GET USER BY ID
// ==========================

router.get("/:id", async(req,res)=>{


    try{

        const user = await User.findById(req.params.id)
        .select("-password");


        res.json(user);


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }


});




// ==========================
// UPDATE USER
// ==========================

router.put("/:id", async(req,res)=>{


    try{

        const user = await User.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new:true
            }

        )
        .select("-password");


        res.json(user);


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }


});




// ==========================
// DELETE USER
// ==========================

router.delete("/:id", async(req,res)=>{


    try{


        await User.findByIdAndDelete(req.params.id);


        res.json({

            message:"User Deleted Successfully"

        });


    }catch(error){


        res.status(500).json({

            message:error.message

        });


    }


});



module.exports = router;