import express from "express";
import {
  createOrder,
  getOrderById,
  getMyOrders,
  updateOrderToPaid,
} from "../Controller/orderController.js";


const router = express.Router();

// Create order
router.post("/", createOrder);

// Get order by ID
router.get("/:id", getOrderById);

// Get logged in user orders
router.get("/myorders", getMyOrders);

// Update order to paid
router.put("/:id/pay", updateOrderToPaid);

export default router;
