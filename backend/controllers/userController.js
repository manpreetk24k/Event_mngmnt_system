import User from '../models/User.js';

// @desc    Get user profile
// @route   GET /api/users/profile
export async function getProfile(req, res, next) {
  try {
    const user = await User.findById(req.user.id);
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
}

// @desc    Update user profile
// @route   PUT /api/users/profile
export async function updateProfile(req, res, next) {
  try {
    const allowedFields = { name: req.body.name, avatar: req.body.avatar };
    // Remove undefined fields
    Object.keys(allowedFields).forEach(
      (key) => allowedFields[key] === undefined && delete allowedFields[key],
    );

    const user = await User.findByIdAndUpdate(req.user.id, allowedFields, {
      new: true,
      runValidators: true,
    });

    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
}

// @desc    Change password
// @route   PUT /api/users/change-password
export async function changePassword(req, res, next) {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user.id).select('+passwordHash');

    const isMatch = await user.matchPassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Current password is incorrect' });
    }

    user.passwordHash = newPassword;
    await user.save();

    const token = user.getSignedJwtToken();

    res.json({ success: true, token, message: 'Password changed successfully' });
  } catch (err) {
    next(err);
  }
}
