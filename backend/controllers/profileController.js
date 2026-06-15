const User =
require("../models/User");

const Address =
require("../models/Address");

/* USER PROFILE */

exports.getProfile =
async (req,res)=>{

    try{

        const user =
        await User.findById(
            req.user.id
        ).select("-password");

        res.status(200).json(
            user
        );

    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};

/* SAVE ADDRESS */

exports.saveAddress =
async (req,res)=>{

    try{

        const address =
        await Address.create({

            user:req.user.id,

            fullName:req.body.fullName,

            phone:req.body.phone,

            addressLine1:req.body.addressLine1,

            addressLine2:req.body.addressLine2,

            city:req.body.city,

            state:req.body.state,

            pincode:req.body.pincode

        });

        res.status(201).json(
            address
        );

    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};

/* GET ADDRESSES */

exports.getAddresses =
async (req,res)=>{

    try{

        const addresses =
        await Address.find({

            user:req.user.id

        });

        res.status(200).json(
            addresses
        );

    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};