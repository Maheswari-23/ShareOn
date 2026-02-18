const {
  createDonation,
  getAllDonations,
  getDonationById,
  updateDonation,
  deleteDonation,
  getDonationsByUserId,
} = require("../services/donationService");

const { sendNotificationToAll } = require("./notificationController");

/* ================= CREATE DONATION ================= */

const createDonationController = async (req, res) => {
  try {
    const picturePath = req.file ? req.file.path : null;

    const {
      userId,
      title,
      donationType,
      quantity,
      place,
      description,
      contactNumber,
      status,
    } = req.body;

    // ✅ Basic Validation
    if (!userId || !title || !donationType || !place || !contactNumber) {
      return res.status(400).json({
        error:
          "userId, title, donationType, place and contactNumber are required",
      });
    }

    const donationData = {
      userId,
      title,
      donationType,
      quantity,
      place,
      description,
      contactNumber,
      picture: picturePath,
      status: status || "Available",
    };

    const newDonation = await createDonation(donationData);

    // 🔔 SEND NOTIFICATION TO ALL USERS
    await sendNotificationToAll(
      "❤️ New Donation Posted",
      `${title} available at ${place}`
    );

    res.status(201).json({
      message: "Donation created successfully",
      donation: newDonation,
    });

  } catch (error) {
    console.error("Create Donation Error:", error);
    res.status(500).json({ error: "Failed to create donation" });
  }
};

/* ================= GET ALL DONATIONS ================= */

const getAllDonationsController = async (req, res) => {
  try {
    const donations = await getAllDonations();
    res.status(200).json(donations);
  } catch (error) {
    console.error("Fetch All Donations Error:", error);
    res.status(500).json({ error: "Failed to fetch donations" });
  }
};

/* ================= GET DONATION BY ID ================= */

const getDonationByIdController = async (req, res) => {
  try {
    const donation = await getDonationById(req.params.id);

    if (!donation) {
      return res.status(404).json({ error: "Donation not found" });
    }

    res.status(200).json(donation);
  } catch (error) {
    console.error("Fetch Donation By ID Error:", error);
    res.status(500).json({ error: "Failed to fetch donation" });
  }
};

/* ================= GET DONATIONS BY USER ================= */

const getDonationsByUserIdController = async (req, res) => {
  try {
    const { userId } = req.params;
    const donations = await getDonationsByUserId(userId);

    res.status(200).json(donations);
  } catch (error) {
    console.error("Fetch Donations By User Error:", error);
    res.status(500).json({ error: "Failed to fetch donations for user" });
  }
};

/* ================= UPDATE DONATION ================= */

const updateDonationController = async (req, res) => {
  try {
    const updatedDonation = await updateDonation(req.params.id, req.body);

    if (!updatedDonation) {
      return res.status(404).json({ error: "Donation not found" });
    }

    res.status(200).json({
      message: "Donation updated successfully",
      donation: updatedDonation,
    });

  } catch (error) {
    console.error("Update Donation Error:", error);
    res.status(500).json({ error: "Failed to update donation" });
  }
};

/* ================= DELETE DONATION ================= */

const deleteDonationController = async (req, res) => {
  try {
    const deletedDonation = await deleteDonation(req.params.id);

    if (!deletedDonation) {
      return res.status(404).json({ error: "Donation not found" });
    }

    res.status(200).json({
      message: "Donation deleted successfully",
    });

  } catch (error) {
    console.error("Delete Donation Error:", error);
    res.status(500).json({ error: "Failed to delete donation" });
  }
};

module.exports = {
  createDonationController,
  getAllDonationsController,
  getDonationByIdController,
  getDonationsByUserIdController,
  updateDonationController,
  deleteDonationController,
};
