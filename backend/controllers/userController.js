import bcrypt from 'bcryptjs';
import store from '../db/store.js';

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await store.getAllUsers();
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    // IDOR / BOLA Prevention: Non-admin can only access their own user profile
    if (req.user.role !== 'admin' && req.user.id !== req.params.id) {
      return res.status(403).json({
        success: false,
        message: 'Access forbidden: You can only view your own user profile.'
      });
    }

    const user = await store.findUserById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    // IDOR / BOLA Prevention: Non-admin can only update their own profile
    if (req.user.role !== 'admin' && req.user.id !== req.params.id) {
      return res.status(403).json({
        success: false,
        message: 'Access forbidden: You can only modify your own profile.'
      });
    }

    const payload = { ...req.body };

    // Prevent privilege escalation: only admin can modify roles
    if (payload.role && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access forbidden: You are not authorized to modify user roles.'
      });
    }

    // Hash password if updating password
    if (payload.password) {
      if (payload.password.length < 6) {
        return res.status(400).json({
          success: false,
          message: 'Password must be at least 6 characters long.'
        });
      }
      payload.password_hash = await bcrypt.hash(payload.password, 10);
      delete payload.password;
    }

    const updatedUser = await store.updateUser(req.params.id, payload);
    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    res.status(200).json(updatedUser);
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const success = await store.deleteUser(req.params.id);
    if (!success) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    res.status(200).json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    next(error);
  }
};
