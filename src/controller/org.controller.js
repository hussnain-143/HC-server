import { asyncHandler } from "../util/AsyncHandler.js";
import { ApiError } from "../util/ApiError.js";
import { ApiResponse } from "../util/ApiResponse.js";
import { coverageSchema } from "../validation/org.js";
import prisma from "../config/prisma.js";

// Get all organizations with optional filtering by type and role
export const getAllOrganizations = asyncHandler(async (req, res) => {
    try {
        const { type, role } = req.query;
        const organizations = await prisma.organization.findMany(
            {
                where: {
                    ...(type && { type }),
                    ...(role && { role }),
                },
                select: {
                    id: true,
                    name: true,
                    type: true,
                    role: true,
                    contact_info: true,
                    coverage_areas: true,
                }
            }
        );
        return res.status(200).json(new ApiResponse("Organizations fetched successfully", organizations, 200));

        
    } catch (error) {
        console.error("Get All Orgs error:", error);
        throw  new ApiError("Failed to fetch organizations", 500);
        
    }
});

// Get organization by ID
export const getOrganizationById = asyncHandler(async (req, res) => {
    try {
        const { id } = req.params;
        const organization = await prisma.organization.findUnique({
            where: { id },
            select: {
                id: true,
                name: true,
                type: true,
                role: true,
                contact_info: true,
                coverage_areas: true,
            }
        });
        if (!organization) {
            throw new ApiError("Organization not found", 404);
        }
        return res.status(200).json(new ApiResponse("Organization fetched successfully", organization, 200));
    } catch (error) {
        console.error("Get Org By Id error:", error);
        throw  new ApiError("Failed to fetch organization", 500);
    }
});

// Update coverage areas for an organization
export const updateCoverageAreas = asyncHandler(async (req, res) => {
    try {
        const { id } = req.params;
        
        const coverageData = coverageSchema.parse(req.body.coverage_areas);

        await prisma.$transaction([
        prisma.coverageArea.deleteMany({ where: { organization_id: id } }),
        prisma.coverageArea.createMany({
            data: coverageData.map(area => ({ ...area, organization_id: id }))
        })
        ]);

        const updatedOrg = await prisma.organization.findUnique({
        where: { id },
        include: { coverage_areas: true }
        });

        return res.status(200).json(new ApiResponse("Coverage areas updated successfully", updatedOrg, 200));
    } catch (error) {
        console.error("Update Coverage error:", error);
        throw  new ApiError("Failed to update coverage areas", 500);
    }
});