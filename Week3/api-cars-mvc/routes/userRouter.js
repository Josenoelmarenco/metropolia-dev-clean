//routes/userRouter.js
const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require('../controllers/userControllers');

// GET /users
router.get('/', getAllUsers);

// POST /users
router.post('/', createUser);

// GET /users/:userId
router.get('/:id', getUserById);

// PUT /users/:userId
router.put('/:id', updateUser);

// DELETE /users/:userId
router.delete('/:id', deleteUser);

module.exports = router;
