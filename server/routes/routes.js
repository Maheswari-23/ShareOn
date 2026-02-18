const express = require("express");

const {
  createUserController,
  getUsersController,
  loginUserController,
  logoutUserController,
  getUserByIdController,
} = require("../controllers/userController");

const {
  createDonationController,
  getAllDonationsController,
  getDonationByIdController,
  updateDonationController,
  deleteDonationController,
  getDonationsByUserIdController,
} = require("../controllers/donationController");

const {
  createRecycleController,
  getAllRecyclesController,
  getRecycleByIdController,
  updateRecycleController,
  deleteRecycleController,
  getRecyclesByUserIdController,
} = require("../controllers/recycleController");

const {
  createBiogasPlantController,
  getAllBiogasPlantsController,
  getBiogasPlantByIdController,
  updateBiogasPlantController,
  deleteBiogasPlantController,
} = require("../controllers/biogasPlantController");

const dataAggregationController = require("../controllers/dataAggregationController");

const { saveTokenController } = require("../controllers/notificationController");

const authenticateToken = require("../middleware/auth");
const upload = require("../middleware/upload");

const router = express.Router();

/* ================= USERS ================= */

router.post("/users", createUserController);
router.get("/users", authenticateToken, getUsersController);
router.get("/users/:userId", getUserByIdController);
router.post("/login", loginUserController);
router.post("/logout", logoutUserController);

/* 🔔 SAVE FCM TOKEN */
router.post("/save-token", saveTokenController);

/* ================= DONATIONS ================= */

router.post("/donations", upload.single("picture"), createDonationController);
router.get("/donations", getAllDonationsController);
router.get("/donations/:id", getDonationByIdController);
router.put("/donations/:id", updateDonationController);
router.delete("/donations/:id", deleteDonationController);
router.get("/donations/user/:userId", getDonationsByUserIdController);

/* ================= RECYCLE ================= */

router.post("/recycle", upload.single("picture"), createRecycleController);
router.get("/recycle", getAllRecyclesController);
router.get("/recycle/:id", getRecycleByIdController);
router.put("/recycle/:id", updateRecycleController);
router.delete("/recycle/:id", deleteRecycleController);
router.get("/recycle/user/:userId", getRecyclesByUserIdController);

/* ================= DATA ================= */

router.get("/data-aggregation", dataAggregationController.getAggregatedData);
router.get(
  "/biogasplants/data-aggregation/:userId",
  dataAggregationController.getRecycleDataByUserId
);

/* ================= BIOGAS PLANTS ================= */

router.post("/biogasplants", createBiogasPlantController);
router.get("/biogasplants", getAllBiogasPlantsController);
router.get("/biogasplants/:id", getBiogasPlantByIdController);
router.put("/biogasplants/:id", updateBiogasPlantController);
router.delete("/biogasplants/:id", deleteBiogasPlantController);

module.exports = router;
