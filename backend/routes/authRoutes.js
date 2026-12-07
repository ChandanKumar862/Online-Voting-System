import express from 'express';
import { body } from 'express-validator';
import { register, login, logout, getCurrentUser } from '../controllers/authController.js';
import { authenticateToken } from '../middlewares/authMiddleware.js';
import { handleValidationErrors } from '../middlewares/validateMiddleware.js';
import { authRateLimiter } from '../middlewares/rateLimitMiddleware.js';

const router = express.Router();

router.post(
  '/register',
  authRateLimiter,
  [
    body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
    body('name')
      .optional()
      .trim()
      .custom((value, { req }) => {
        if (!value && !req.body.fullName) {
          throw new Error('Name or fullName is required');
        }
        return true;
      })
  ],
  handleValidationErrors,
  register
);

router.post(
  '/login',
  authRateLimiter,
  [
    body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
    body('password').notEmpty().withMessage('Password is required')
  ],
  handleValidationErrors,
  login
);

router.post('/logout', logout);

router.get('/me', authenticateToken, getCurrentUser);

export default router;
