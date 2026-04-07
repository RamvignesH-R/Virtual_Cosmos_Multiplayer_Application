const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true },
  avatarSettings: {
    color: { type: String, default: '#ffcc99' },
    shirtColor: { type: String, default: '#3366cc' },
    accessory: { type: String, default: 'none' }
  },
  lastActive: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
