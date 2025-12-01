import Codes from "../../../../config/status_code.js";
import User from "../../../../database/models/User.js";
import middleware from "../../../../middleware/hader_validator.js";

// REGISTER USER
export const registerUserDB = async ({ name, email, password }) => {
  const userExists = await User.findOne({ email });

  if (userExists) return "EXISTS";

  const user = await User.create({ name, email, password });
  return middleware.sendApiResponse(
    res,
    Codes.SUCCESS,
    "getUserProfile successfully",
    user
  );
};



// LOGIN USER
export const loginUserDB = async ({ email, password }) => {
  const user = await User.findOne({ email });

  if (user && password === user.password) {
    return user;
  }

  return null;
};

// GET PROFILE
export const getUserProfileDB = async (userId) => {
  return await User.findById(userId).select("-password");
};

// UPDATE PROFILE
export const updateUserProfileDB = async (userId, updates) => {
  const user = await User.findById(userId);

  if (!user) return null;

  user.name = updates.name || user.name;
  user.email = updates.email || user.email;

  if (updates.password) user.password = updates.password;

  return await user.save();
};

// ADD TO WISHLIST
export const addToWishlistDB = async (userId, productId) => {
  const user = await User.findById(userId);
  if (!user) throw new Error("User not found");

  if (!user.wishlist.includes(productId)) {
    user.wishlist.push(productId);
    await user.save();
  }
  return user.wishlist;
};

export const removeFromWishlistDB = async (userId, productId) => {
  const user = await User.findById(userId);
  if (!user) throw new Error("User not found");

  user.wishlist = user.wishlist.filter((id) => id.toString() !== productId);
  await user.save();
  return user.wishlist;
};
