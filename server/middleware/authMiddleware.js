import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

// Load environment variables (make sure path is correct based on your project)
dotenv.config({ path: '../../.env' });

export const authenticateUser = (req, res, next) => {
  // 1. Get token from Authorization header
  const token = req.header('Authorization')?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    // 2. Verify the token using secret key from .env
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3. Attach user to request (so you can use req.user in controller)
    req.user = decoded;

    // 4. Proceed to next middleware or route
    next();
  } catch (err) {
    // 5. Token is invalid or expired
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};
