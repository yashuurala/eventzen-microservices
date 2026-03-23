const db = require("../config/db");

// Create Venue
exports.createVenue = (req, res) => {
    const { name, location, capacity, price } = req.body;

    const sql = "INSERT INTO venues(name,location,capacity,price) VALUES(?,?,?,?)";

    db.query(sql, [name, location, capacity, price], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(201).json({
            message: "Venue created successfully",
            venueId: result.insertId
        });
    });
};


// Get All Venues
exports.getVenues = (req, res) => {

    db.query("SELECT * FROM venues", (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(200).json(result);
    });

};


// Get Venue By ID
exports.getVenueById = (req, res) => {

    const id = req.params.id;

    db.query("SELECT * FROM venues WHERE id=?", [id], (err, result) => {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.length === 0) {
            return res.status(404).json({ message: "Venue not found" });
        }

        res.status(200).json(result[0]);
    });

};


// Update Venue
exports.updateVenue = (req, res) => {

    const id = req.params.id;
    const { name, location, capacity, price } = req.body;

    const sql = "UPDATE venues SET name=?,location=?,capacity=?,price=? WHERE id=?";

    db.query(sql, [name, location, capacity, price, id], (err, result) => {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Venue not found" });
        }

        res.status(200).json({ message: "Venue updated successfully" });
    });

};


// Delete Venue
exports.deleteVenue = (req, res) => {

    const id = req.params.id;

    db.query("DELETE FROM venues WHERE id=?", [id], (err, result) => {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Venue not found" });
        }

        res.status(200).json({ message: "Venue deleted successfully" });
    });

};