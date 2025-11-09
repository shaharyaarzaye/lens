import jwt from 'jsonwebtoken';
import config from '../config/env.js';

export default function authMiddleware(req, res, next) {
  let token;
  
  // Check for token in cookies first (preferred method)
  if (req.cookies.jwt) {
    token = req.cookies.jwt;
  } 
  // Fallback to Authorization header
  else {
    const authHeader = req.headers.authorization || req.headers['authorization'];
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    }
  }

  if (!token) {
    return res.status(401).json({ message: "Authentication required. Please log in." });
  }

  try {
    const decoded = jwt.verify(token, config.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    // Clear the invalid cookie if present
    if (req.cookies.jwt) {
      res.clearCookie('jwt');
    }
    return res.status(403).json({ message: "Session expired. Please log in again." });
  }
}
