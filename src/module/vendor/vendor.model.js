import mongoose from "mongoose";

const vendorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    contactPersonName: { type: String, trim: true },
    contactNumber: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true },
    status: { type: Boolean, default: true, required: true },
  },
  { timestamps: true },
);

const VendorModel = mongoose.model("Vendors", vendorSchema);

export default VendorModel;
