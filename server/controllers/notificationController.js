const admin = require("../config/firebaseAdmin");
const User = require("../models/User");

// 🔔 Save FCM Token
const saveTokenController = async (req, res) => {
  try {
    const { userId, token } = req.body;

    await User.findOneAndUpdate(
      { userId },
      { $addToSet: { fcmTokens: token } } // prevents duplicates
    );

    res.status(200).json({ message: "Token saved successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🔔 Send Notification to All Users
const sendNotificationToAll = async (title, body) => {
  try {
    const users = await User.find({}, "fcmTokens");

    const tokens = users.flatMap((user) => user.fcmTokens);

    if (tokens.length === 0) return;

    const message = {
      notification: {
        title,
        body,
      },
      tokens,
    };

    const response = await admin.messaging().sendMulticast(message);

    // Optional: remove invalid tokens
    response.responses.forEach((resp, index) => {
      if (!resp.success) {
        console.log("Invalid token:", tokens[index]);
      }
    });

  } catch (error) {
    console.error("Notification Error:", error);
  }
};

module.exports = {
  saveTokenController,
  sendNotificationToAll,
};
