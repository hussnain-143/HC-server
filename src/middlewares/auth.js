import jwt from 'jsonwebtoken';
import { ApiError } from '../util/ApiError.js';

export const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '') || req.cookies.token;

  if (!token) {
    return next(new ApiError('Access denied. No token provided.', 401));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'supersecretkey123');
    req.user = decoded;
    next();
  } catch (ex) {
    return next(new ApiError('Invalid token.', 400));
  }
};