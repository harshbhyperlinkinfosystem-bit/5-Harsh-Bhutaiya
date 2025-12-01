import cryptoLib from "cryptlib";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import { EventEmitter } from "events";

EventEmitter.defaultMaxListeners = 20;

dotenv.config();

if (!process.env.KEY || !process.env.IV || !process.env.JWT_SECRET_TOKEN) {
  throw new Error("KEY, IV, and JWT_SECRET_TOKEN must be set in .env");
}

const KEY = cryptoLib.getHashSha256(process.env.KEY, 32);
const IV = process.env.IV;

export const generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET_TOKEN, { expiresIn: "7d" });
};

export const matchPassword = async (enteredPassword, hashedPassword) => {
  try {
    return await bcrypt.compare(enteredPassword, hashedPassword);
  } catch (error) {
    console.error("Password comparison error:", error);
    throw new Error("Password comparison failed");
  }
};

const sendApiResponse = (res, resCode, msgKey, resData = null) => {
  try {
    const responseJson = {
      code: resCode,
      message: msgKey,
      data: resData,
    };
    return res.status(resCode).json(responseJson);
  } catch (error) {
    console.error("sendApiResponse Error:", error);
    return res.status(500).json({
      code: 500,
      message: "Internal server error",
      data: null,
    });
  }
};

const validateHeaderToken = (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader) return res.status(401).json({ message: "Token not provided" });

    const token = authHeader.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Invalid token" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET_TOKEN);
    req.user = { id: decoded.id, email: decoded.email, role: decoded.role };
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

const encryption = (data) => {
  try {
    return cryptoLib.encrypt(JSON.stringify(data), KEY, IV);
  } catch (error) {
    console.error("Encryption error:", error.message);
    throw new Error("Encryption failed");
  }
};

const decryption = (encryptedData) => {
  try {
    const decrypted = cryptoLib.decrypt(encryptedData, KEY, IV);
    return JSON.parse(decrypted);
  } catch (error) {
    console.error("Decryption error:", error.message);
    throw new Error("Decryption failed");
  }
};


export default {
  generateToken,
  matchPassword,
  sendApiResponse,
  validateHeaderToken,
  encryption,
  decryption,
};
