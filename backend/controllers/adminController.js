const Product =
require("../models/Product");

const Order =
require("../models/Order");

const User =
require("../models/User");

/* DASHBOARD */

exports.getDashboard =
async (req,res)=>{

try{

const users =
await User.countDocuments();

const products =
await Product.countDocuments();

const orders =
await Order.countDocuments();

res.json({

users,
products,
orders

});

}
catch(error){

res.status(500).json({

message:
error.message

});

}

};

/* ALL ORDERS */

exports.getAllOrders =
async (req,res)=>{

try{

const orders =
await Order.find()
.populate("user");

res.json(
orders
);

}
catch(error){

res.status(500).json({

message:
error.message

});

}

};

/* DELETE PRODUCT */

exports.deleteProduct =
async (req,res)=>{

try{

await Product.findByIdAndDelete(
req.params.id
);

res.json({

success:true,

message:
"Product Deleted"

});

}
catch(error){

res.status(500).json({

message:
error.message

});

}

};