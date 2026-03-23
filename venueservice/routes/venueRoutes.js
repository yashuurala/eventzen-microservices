const express = require("express");
const router = express.Router();
const venueController = require("../controllers/venueController");

router.post("/venues",venueController.createVenue);
router.get("/venues",venueController.getVenues);
router.get("/venues/:id",venueController.getVenueById);
router.put("/venues/:id",venueController.updateVenue);
router.delete("/venues/:id",venueController.deleteVenue);

module.exports=router;