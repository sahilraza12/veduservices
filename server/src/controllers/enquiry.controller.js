import { Enquiry } from "../models/enquiry.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

// POST /api/v1/enquiries — Student form submit karega
const createEnquiry = asyncHandler(async (req, res) => {
  const {
    name,
    phone,
    email,
    interestedIn,
    message,
    source,
    whatsappClicked,
  } = req.body;

  if (!name?.trim() || !phone?.trim() || !email?.trim() || !interestedIn?.trim()) {
    throw new ApiError(400, "Name, phone, email, and interested course are required");
  }

  const enquiry = await Enquiry.create({
    name: name.trim(),
    phone: phone.trim(),
    email: email.trim(),
    interestedIn: interestedIn.trim(),
    message: message?.trim() || "",
    source: source === "WhatsApp" ? "WhatsApp" : "Website Contact Form",
    whatsappClicked: Boolean(whatsappClicked),
  });

  return res
    .status(201)
    .json(new ApiResponse(201, enquiry, "Enquiry submitted successfully"));
});

// GET /api/v1/enquiries — Admin panel ke liye saari enquiries fetch karna
const getAllEnquiries = asyncHandler(async (req, res) => {
  const enquiries = await Enquiry.find().sort({ createdAt: -1 });

  return res
    .status(200)
    .json(new ApiResponse(200, enquiries, "Enquiries fetched successfully"));
});

// PATCH /api/v1/enquiries/:id/status — Admin status update karega
const updateEnquiryStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const allowedStatuses = ["New", "Contacted", "Admitted", "Closed"];
  if (!allowedStatuses.includes(status)) {
    throw new ApiError(400, "Invalid status value");
  }

  const updated = await Enquiry.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  );

  if (!updated) {
    throw new ApiError(404, "Enquiry not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, updated, "Enquiry status updated"));
});

// DELETE /api/v1/enquiries/:id — Admin enquiry delete karega
const deleteEnquiry = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const deleted = await Enquiry.findByIdAndDelete(id);
  if (!deleted) {
    throw new ApiError(404, "Enquiry not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, null, "Enquiry deleted successfully"));
});

export {
  createEnquiry,
  getAllEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
};




