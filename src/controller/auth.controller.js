import { asyncHandler } from "../util/AsyncHandler.js";
import { ApiError } from "../util/ApiError.js";
import { ApiResponse } from "../util/ApiResponse.js";
import { registerSchema, loginSchema } from "../validation/auth.js";
import prisma from "../config/prisma.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// registration controller
export const register = asyncHandler(async (req, res) => {
  try {
    const validatedData = registerSchema.parse(req.body);

    const existingUser = await prisma.organization.findFirst({
      where: {
        contact_info: {
          path: ['email'],
          equals: validatedData.contact_info.email,
        },
      },
    });

    if (existingUser) {
      throw new ApiError("Organization already exists with this email", 400, ["Organization already exists with this email"]);
    }

    const hashedPassword = await bcrypt.hash(validatedData.password, 10);

    const newUser = await prisma.organization.create({
      data: {
        name: validatedData.name,
        password: hashedPassword,
        type: validatedData.type,
        role: validatedData.role,
        contact_info: validatedData.contact_info,
      },
    });

    return res
      .status(201)
      .json(
        new ApiResponse(
          "Organization registered successfully",
          { organizationId: newUser.id },
          201
        )
      );
  } catch (error) {
    console.error("Registration error:", error);
    throw new ApiError("Failed to register organization", 500, ["Failed to register organization"]);
  }
});

// login controller
export const login = asyncHandler(async (req, res) => {
  try {
    const validatedData = loginSchema.parse(req.body);

    const user = await prisma.organization.findFirst({
      where: {
        contact_info: {
          path: ['email'],
          equals: validatedData.email,
        },
      },
    });
    if (!user) {
      throw new ApiError("Invalid email or password", 401, ["Invalid email or password"]);
    }

    const isPasswordValid = await bcrypt.compare(
      validatedData.password,
      user.password
    );
    if (!isPasswordValid) {
      throw new ApiError("Invalid email or password", 401, ["Invalid email or password"]);
    }
    const token = jwt.sign(
      { organizationId: user.id, email: validatedData.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    const options = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    };

    return res
      .status(200)
      .cookie("token", token, options)
      .json(new ApiResponse("Login successful", { token }, 200));
  } catch (error) {
    console.error("Login error:", error);
    throw new ApiError("Failed to login", 500, ["Failed to login"]);
  }
});

// get me controller
export const getMe = asyncHandler(async (req, res) => {
  try {
    const organizationId = req.user.organizationId;

    const user = await prisma.organization.findUnique({
      where: { id: organizationId },
      select: {
        id: true,
        name: true,
        type: true,
        role: true,
        contact_info: true,
        created_at: true,
      },
    });

    if (!user) {
      throw new ApiError("Organization not found", 404);
    }

    return res
      .status(200)
      .json(new ApiResponse("Organization fetched successfully", { organization: user }, 200));
  } catch (error) {
    throw new ApiError("Failed to fetch organization", 500);
  }
});

// logout controller
export const logout = asyncHandler(async (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json(new ApiResponse("Logout successful", null, 200));
  } catch (error) {
    throw new ApiError("Failed to logout", 500);
  }
});
