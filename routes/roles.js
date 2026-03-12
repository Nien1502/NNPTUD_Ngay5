
const express = require('express');
const router = express.Router();
const Role = require('../schemas/role');
const User = require('../schemas/users');

// Get all users with this role id
router.get('/:id/users', async (req, res) => {
  try {
    const users = await User.find({ role: req.params.id, deleted: false }).populate('role');
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create Role
router.post('/', async (req, res) => {
  try {
    const role = new Role(req.body);
    await role.save();
    res.status(201).json(role);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all Roles (not deleted)
router.get('/', async (req, res) => {
  try {
    const roles = await Role.find({ deleted: false });
    res.json(roles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get Role by ID
router.get('/:id', async (req, res) => {
  try {
    const role = await Role.findOne({ _id: req.params.id, deleted: false });
    if (!role) return res.status(404).json({ error: 'Role not found' });
    res.json(role);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update Role
router.put('/:id', async (req, res) => {
  try {
    const role = await Role.findOneAndUpdate(
      { _id: req.params.id, deleted: false },
      req.body,
      { new: true }
    );
    if (!role) return res.status(404).json({ error: 'Role not found' });
    res.json(role);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Soft Delete Role
router.delete('/:id', async (req, res) => {
  try {
    const role = await Role.findOneAndUpdate(
      { _id: req.params.id, deleted: false },
      { deleted: true },
      { new: true }
    );
    if (!role) return res.status(404).json({ error: 'Role not found' });
    res.json({ message: 'Role soft deleted', role });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
