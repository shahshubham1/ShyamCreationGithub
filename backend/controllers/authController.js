const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/* =========================
REGISTER
========================= */

exports.registerUser = async (req, res) => {

    try {

        const {
            name,
            email,
            password
        } = req.body;

        const existingUser =
        await User.findOne({ email });

        if(existingUser){

            return res.status(400).json({
                message:
                "User already exists"
            });

        }

        const salt =
        await bcrypt.genSalt(10);

        const hashedPassword =
        await bcrypt.hash(
            password,
            salt
        );

        const user =
        await User.create({

            name,
            email,
            password: hashedPassword

        });

        res.status(201).json({

            success:true,

            message:
            "User Registered Successfully",

            user: {
                id:user._id,
                name:user.name,
                email:user.email
            }

        });

    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};

/* =========================
LOGIN
========================= */

exports.loginUser = async (req,res)=>{

    try{

        const {
            email,
            password
        } = req.body;

        const user =
        await User.findOne({ email });

        if(!user){

            return res.status(400).json({
                message:
                "Invalid Credentials"
            });

        }

        const match =
        await bcrypt.compare(
            password,
            user.password
        );

        if(!match){

            return res.status(400).json({
                message:
                "Invalid Credentials"
            });

        }

        const token =
        jwt.sign(

            {
                id:user._id
            },

            process.env.JWT_SECRET,

            {
                expiresIn:"7d"
            }

        );

        res.status(200).json({

            success:true,

            token,

            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }

        });

    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};