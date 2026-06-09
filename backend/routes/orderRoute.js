import express from 'express'
import {placeOrder, PlaceOrderStripe, PlaceOrderRazorpay, allOrders , userOrders, updateStatus, verifyStripe, verifyRazorpay} from '../controllers/orderController.js'
import adminAuth from '../middleware/adminAuth.js' 
import AuthUser from '../middleware/auth.js'

const orderRouter = express.Router()

//Admin features
orderRouter.post('/list',adminAuth,allOrders)
orderRouter.post('/status',adminAuth,updateStatus)

//Payment Features
orderRouter.post('/place',AuthUser,placeOrder)
orderRouter.post('/stripe',AuthUser,PlaceOrderStripe)
orderRouter.post('/razorpay',AuthUser,PlaceOrderRazorpay)

//User Feature
orderRouter.post('/userorders',AuthUser,userOrders)

//verify payment
orderRouter.post('/verifyStripe',AuthUser, verifyStripe)
orderRouter.post('/verifyRazorpay',AuthUser, verifyRazorpay)

export default orderRouter