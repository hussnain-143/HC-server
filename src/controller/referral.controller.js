import { asyncHandler } from "../util/AsyncHandler.js";
import { ApiError } from "../util/ApiError.js";
import { ApiResponse } from "../util/ApiResponse.js";
import { referralSchema, statusSchema } from "../validation/referral.js";
import prisma from "../config/prisma.js";

// Create a new referral
export const createReferral = asyncHandler(async (req, res) => {
  try {
    const validatedData = referralSchema.parse(req.body);
    const sender_org_id = req.user.organizationId;

    const receiverOrg = await prisma.organization.findUnique({
      where: { id: validatedData.receiver_org_id },
    });
    if (
      !receiverOrg ||
      (receiverOrg.role !== "receiver" && receiverOrg.role !== "both")
    ) {
      throw new ApiError(
        "Receiver organization not found or invalid role",
        400
      );
    }

    const newReferral = await prisma.referral.create({
      data: {
        sender_org_id: sender_org_id,
        receiver_org_id: validatedData.receiver_org_id,
        patient_name: validatedData.patient_name,
        insurance_number: validatedData.insurance_number,
        notes: validatedData.notes,
      },
    });

    return res
      .status(201)
      .json(new ApiResponse("Referral created successfully", newReferral, 201));
  } catch (error) {
    console.error("Referral creation error:", error);
    throw new ApiError(error?.message || "Failed to create referral", error?.statusCode || 500);
  }
});

// geList referrals (filter by sender or receiver org)
export const getReferrals = asyncHandler(async (req, res) => {
  try {
    const org_id = req.user.organizationId;
    const { role } = req.query;

    let where = {};
    if (role === "sender") {
      where = { sender_org_id: org_id };
    } else if (role === "receiver") {
      where = { receiver_org_id: org_id };
    } else {
      where = {
        OR: [{ sender_org_id: org_id }, { receiver_org_id: org_id }],
      };
    }

    const referrals = await prisma.referral.findMany({
      where,
      include: {
        sender: { select: { name: true, type: true } },
        receiver: { select: { name: true, type: true } },
      },
      orderBy: { created_at: "desc" },
    });

    return res
      .status(200)
      .json(new ApiResponse("Referrals fetched successfully", referrals, 200));
  } catch (error) {
    console.error("Get Referrals error:", error);
    throw new ApiError("Failed to fetch referrals", 500);
  }
});

// Update referral status
export const updateReferralStatus = asyncHandler(async (req, res) => {
  try {
    const { id } = req.params;
    const validatedData = statusSchema.parse(req.body);
    const org_id = req.user.organizationId;

    const referral = await prisma.referral.findUnique({
      where: { id: id },
    });

    if (
      !referral ||
      (referral.receiver_org_id !== org_id && referral.sender_org_id !== org_id)
    ) {
      throw new ApiError("Referral not found or access denied", 404);
    }

    const updatedReferral = await prisma.referral.update({
      where: { id: id },
      data: { status: validatedData.status },
    });

    return res
      .status(200)
      .json(
        new ApiResponse("Referral status updated successfully", updatedReferral, 200)
      );
  } catch (error) {
    console.error("Update Referral Status error:", error);
    throw new ApiError("Failed to update referral status", 500);
  }
});