import {
  loginUserDB,
  getUserProfileDB,
  updateUserProfileDB,
  addToWishlistDB,
  removeFromWishlistDB,
  registerUserDB,
} from "../module/authModule.js";
import middleware from "../../../../middleware/hader_validator.js";

import { generateToken } from "../../../../middleware/hader_validator.js";
import Codes from "../../../../config/status_code.js";

// REGISTER USER

export const registerUser = async (req, res) => {
  try {
    const user = await registerUserDB(req.body);

    if (user === "EXISTS") {
      return res.status(400).json({ message: "User already exists" });
    }

    return middleware.sendApiResponse(
      res,
      Codes.SUCCESS,
      "register successfully",
      {
        user,
        token: generateToken(user._id),
      }
    );
  } catch (error) {
    return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
  }
};

// LOGIN USER
export const loginUser = async (req, res) => {
  try {
    const user = await loginUserDB(req.body);

    if (!user) {
      // return res.status(401).json({ message: "Invalid email or password" });
      return middleware.sendApiResponse(
        res,
        Codes.UNAUTHORIZED,
        "Invalid email or password",
        null
      );
    }

    return middleware.sendApiResponse(
      res,
      Codes.SUCCESS,
      "login successfully",
      {
        user,
        token: generateToken(user._id),
      }
    );
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// GET PROFILE
export const getUserProfile = async (req, res) => {
  try {
    const user = await getUserProfileDB(req.user._id);

    if (!user) {
      return middleware.sendApiResponse(
        res,
        Codes.ERROR,
        "User not found",
        null
      );
    }

    return middleware.sendApiResponse(
      res,
      Codes.SUCCESS,
      "User profile fetched successfully",
      user
    );
  } catch (error) {
    return middleware.sendApiResponse(
      res,
      Codes.ERROR,
      "getUserProfile Error",
      error.message
    );
  }
};

// UPDATE PROFILE
export const updateUserProfile = async (req, res) => {
  try {
    const updatedUser = await updateUserProfileDB(req.user._id, req.body);

    if (!updatedUser)
      return middleware.sendApiResponse(
        res,
        Codes.ERROR,
        "User not found",
        null
      );

    return middleware.sendApiResponse(
      res,
      Codes.SUCCESS,
      "updateUserProfile successfully",
      { updatedUser, token: generateToken(updatedUser._id) }
    );
  } catch (error) {
    return middleware.sendApiResponse(
      res.json(user),
      Codes.ERROR,
      "updateUserProfile Error",
      error
    );
  }
};

//  ADD TO WISHLIST
export const addToWishlist = async (req, res) => {
  try {
    const wishlist = await addToWishlistDB(req.user._id, req.params.productId);

    return middleware.sendApiResponse(
      res,
      Codes.SUCCESS,
      "updateUserProfile Successfull",
      wishlist
    );
  } catch (error) {
    return middleware.sendApiResponse(
      res,
      Codes.ERROR,
      "addToWishlist Error",
      error.message
    );
  }
};

// REMOVE FROM WISHLIST
export const removeFromWishlist = async (req, res) => {
  try {
    const wishlist = await removeFromWishlistDB(
      req.user._id,
      req.params.productId
    );

    return middleware.sendApiResponse(
      res,
      Codes.SUCCESS,
      "Product added to wishlist",
      wishlist
    );
  } catch (error) {
    return middleware.sendApiResponse(
      res.json(user),
      Codes.ERROR,
      "removeFromWishlist Error",
      error
    );
  }
};

// encrypt
export const encrypt = async (req, res) => {
  try {
    const data = req.body;
    const encryptData = await middleware.encryption(data);
    return middleware.sendApiResponse(
      res,
      Codes.SUCCESS,
      "Encrypted successfully",
      encryptData
    );
  } catch (error) {
    return middleware.sendApiResponse(res, Codes.ERROR, error, null);
  }
};
