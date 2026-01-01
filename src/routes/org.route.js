import express from "express";
import {  getAllOrganizations , getOrganizationById , updateCoverageAreas  } from "../controller/org.controller.js";
import { authMiddleware } from "../middlewares/auth.js";

const Orgrouter = express.Router();

Orgrouter.get("/organizations/", authMiddleware , getAllOrganizations);
Orgrouter.get("/organizations/:id", authMiddleware, getOrganizationById);
Orgrouter.put("/organizations/:id/coverage", authMiddleware, updateCoverageAreas);

export default Orgrouter;
