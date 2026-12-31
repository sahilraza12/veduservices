import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Contact number is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email ID is required"],
      trim: true,
      lowercase: true,
    },
    interestedIn: {
      type: String,
      required: [true, "Course or service selection is required"],
      trim: true,
    },
    message: {
      type: String,
      default: "",
      trim: true,
    },
    source: {
      type: String,
      enum: ["Website Contact Form", "WhatsApp"],
      default: "Website Contact Form",
    },
    whatsappClicked: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ["New", "Contacted", "Admitted", "Closed"],
      default: "New",
    },
  },
  { timestamps: true }
);

export const Enquiry = mongoose.model("Enquiry", enquirySchema);
