import mongoose from "mongoose";
const { Schema } = mongoose;

const userSchema = new Schema({
  name: String,
  email: { type: String, required: true, unique: true },
  password: String,
  isAdmin: { type: Boolean, default: false },
  wishlist: [{ type: Schema.Types.ObjectId, ref: "Product" }],
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

export default User;
