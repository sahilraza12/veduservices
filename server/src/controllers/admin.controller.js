import jwt from "jsonwebtoken";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const loginAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Email and password are required");
  }

  const adminEmail = (
    process.env.ADMIN_EMAIL || "admin@veducationservices.com"
  ).trim();
  const adminPassword = (
    process.env.ADMIN_PASSWORD || "Admin@1234"
  ).trim();

  if (email.trim() !== adminEmail || password.trim() !== adminPassword) {
    throw new ApiError(401, "Invalid admin credentials");
  }

  const token = jwt.sign(
    { email: adminEmail, role: "admin" },
    process.env.JWT_SECRET || "vedu_super_secret_jwt_key_2026",
    { expiresIn: "7d" }
  );

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        { token, email: adminEmail },
        "Admin login successful"
      )
    );
});

export { loginAdmin };
