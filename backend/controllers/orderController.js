import orderModel from "../models/orderModel.js"
import userModel from "../models/userModel.js"
import Stripe from 'stripe'

// gateway initialized
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

// Placing orders using "Cash On Delivery" Method
const placeOrder = async(request, response) => {
    try {
        const {userId, items, amount, address} = request.body

        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod: "COD",
            payment: false,
            date: Date.now()
        }

        const newOrder = new orderModel(orderData)
        await newOrder.save()

        await userModel.findByIdAndUpdate(userId, {cartData:{}})

        response.json({success: true, message: "Order Placed"})
    }
    catch (error) {
        console.log(error)
        response.json({success: false, message: error.message})
    }
}

// Placing orders using "Stripe" Method
const placeOrderStripe = async(request, response) => {
    
}

// Placing orders using "Razorpay" Method
const placeOrderRazorpay = async(request, response) => {
    
}

// All Orders data for Admin Panel
const allOrders = async(request, response) => {
    try {
        const orders = await orderModel.find({})
        response.json({success: true, orders})
    }
    catch (error) {
        console.log(error)
        response.json({success: false, message: error.message})
    }
}

// User Orders data for Frontend
const userOrders = async(request, response) => {
    try {
        const { userId } = request.body

        const orders = await orderModel.find({ userId })
        response.json({success: true, orders})
    }
    catch (error) {
        console.log(error)
        response.json({success: false, message: error.message})
    }
}

// update order status from Admin Panel
const updateStatus = async(request, response) => {
    try {
        const { orderId, status } = request.body
        
        await orderModel.findByIdAndUpdate(orderId, { status })
        response.json({success: true, message: 'Status Updated'})
    }
    catch (error) {
        console.log(error)
        response.json({success: false, message: error.message})
    }
}

export { placeOrder, placeOrderStripe, placeOrderRazorpay, allOrders, userOrders, updateStatus } 