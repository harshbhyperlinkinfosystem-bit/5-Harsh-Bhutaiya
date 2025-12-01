import {
  createOrderDB,
  getOrderByIdDB,
  getMyOrdersDB,
  updateOrderToPaidDB,
} from "../Module/orderModule.js";

// ---------------- CREATE NEW ORDER ----------------
export const createOrder = async (req, res) => {
  try {
    const order = await createOrderDB({
      userId: req.user._id,
      ...req.body,
    });

    if (order.error) return res.status(400).json({ message: order.error });

    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ---------------- GET ORDER BY ID ----------------
export const getOrderById = async (req, res) => {
  try {
    const order = await getOrderByIdDB(req.params.id);

    if (!order) return res.status(404).json({ message: "Order not found" });

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ---------------- GET LOGGED IN USER ORDERS ----------------
export const getMyOrders = async (req, res) => {
  try {
    const orders = await getMyOrdersDB(req.user._id);
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ---------------- UPDATE ORDER TO PAID ----------------
export const updateOrderToPaid = async (req, res) => {
  try {
    const updatedOrder = await updateOrderToPaidDB(req.params.id, req.body);

    if (!updatedOrder)
      return res.status(404).json({ message: "Order not found" });

    res.json(updatedOrder);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
