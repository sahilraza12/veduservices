import { Router } from "express";
import {
  createEnquiry,
  getAllEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
} from "../controllers/enquiry.controller.js";
import { verifyAdmin } from "../middleware/auth.middleware.js";

const router = Router();

router.route("/").post(createEnquiry).get(verifyAdmin, getAllEnquiries);
router.route("/:id/status").patch(verifyAdmin, updateEnquiryStatus);
router.route("/:id").delete(verifyAdmin, deleteEnquiry);

export default router;
