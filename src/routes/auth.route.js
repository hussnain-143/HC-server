import express from "express";
import { register, login , getMe , logout  } from "../controller/auth.controller.js";
import { authMiddleware } from "../middlewares/auth.js";

const Authrouter = express.Router();

Authrouter.post("/organizations", register);
Authrouter.post("/login", login);
Authrouter.get("/me", authMiddleware, getMe);
Authrouter.post("/logout", authMiddleware, logout);

export default Authrouter;
