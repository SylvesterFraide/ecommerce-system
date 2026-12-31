
const User = require("../models/User");
const Order = require("../models/Order");
const mongoose = require("mongoose");

// GET ALL CUSTOMERS
exports.getCustomers = async (req, res) => {
  try {
    const customers = await User.find({ role: "customer" })
      .select("-password")
      .sort({ createdAt: -1 });

    const customersWithOrders = await Promise.all(
      customers.map(async (customer) => {
        const orderCount = await Order.countDocuments({
          customer: customer._id
        });

        return {
          ...customer.toObject(),
          orderCount
        };
      })
    );

    res.status(200).json({
      count: customersWithOrders.length,
      customers: customersWithOrders
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// GET SINGLE CUSTOMER
exports.getCustomerById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid customer ID"
      });
    }

    const customer = await User.findOne({
      _id: req.params.id,
      role: "customer"
    }).select("-password");

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found"
      });
    }

    const orderCount = await Order.countDocuments({
      customer: customer._id
    });

    res.status(200).json({
      customer: {
        ...customer.toObject(),
        orderCount
      }
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// DELETE CUSTOMER
exports.deleteCustomer = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid customer ID"
      });
    }

    const customer = await User.findOne({
      _id: req.params.id,
      role: "customer"
    });

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found"
      });
    }

    const existingOrders = await Order.exists({
      customer: customer._id
    });

    if (existingOrders) {
      return res.status(400).json({
        message: "Cannot delete a customer who has existing orders."
      });
    }

    await customer.deleteOne();

    res.status(200).json({
      message: "Customer deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
