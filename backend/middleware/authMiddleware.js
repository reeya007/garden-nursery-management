const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  let token;

  // check if token exists in request header
  if (req.headers.authorization && 
      req.headers.authorization.startsWith('Bearer')) {
    try {
      // extract token from "Bearer <token>"
      token = req.headers.authorization.split(' ')[1];

      // verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // attach user info to request
      req.user = decoded;
      next();
    } catch (error) {
      res.status(401).json({ message: 'Not authorized, invalid token' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// only admin can access
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Admin access only' });
  }
};

module.exports = { protect, adminOnly };