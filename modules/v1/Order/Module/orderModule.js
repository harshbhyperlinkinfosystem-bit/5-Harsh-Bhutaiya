import Order from "../../../../database/models/Order.js";
import Product from "../../../../database/models/product.js";

// ---------------- CREATE NEW ORDER ----------------
export const createOrderDB = async ({
  userId,
  orderItems,
  shippingAddress,
  paymentMethod,
  taxPrice,
  shippingPrice,
  totalPrice,
}) => {
  if (!orderItems || orderItems.length === 0) {
    return { error: "No order items" };
  }

  // Check stock availability
  for (let item of orderItems) {
    const product = await Product.findById(item.product);
    if (!product) {
      return { error: `Product ${item.name} not found` };
    }
    if (product.stock < item.quantity) {
      return {
        error: `Insufficient stock for ${item.name}. Only ${product.stock} available.`,
      };
    }
  }

  const order = await Order.create({
    user: userId,
    orderItems,
    shippingAddress,
    paymentMethod,
    taxPrice,
    shippingPrice,
    totalPrice,
  });

  // Update product stock
  for (let item of orderItems) {
    await Product.findByIdAndUpdate(item.product, {
      $inc: { stock: -item.quantity },
    });
  }

  return order;
};

// ---------------- GET ORDER BY ID ----------------
export const getOrderByIdDB = async (orderId) => {
  const order = await Order.findById(orderId).populate("user", "name email");
  return order;
};

// ---------------- GET LOGGED IN USER ORDERS ----------------
export const getMyOrdersDB = async (userId) => {
  const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });
  return orders;
};

// ---------------- UPDATE ORDER TO PAID ----------------
export const updateOrderToPaidDB = async (orderId, paymentResult) => {
  const order = await Order.findById(orderId);

  if (!order) return null;

  order.isPaid = true;
  order.paidAt = Date.now();
  order.paymentResult = {
    id: paymentResult.id,
    status: paymentResult.status,
    updateTime: paymentResult.update_time,
    emailAddress: paymentResult.payer.email_address,
  };

  return await order.save();
};
