const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Complaint = require('../models/Complaint');




router.post('/', auth, async (req, res) => {
    const { type, description, isEmergency } = req.body;

    try {
        const newComplaint = new Complaint({
            studentId: req.user.id,
            type,
            description,
            isEmergency
        });

        const complaint = await newComplaint.save();
        res.json(complaint);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});




router.get('/', auth, async (req, res) => {
    try {
        
        if (req.user.role === 'student') {
            const complaints = await Complaint.find({ studentId: req.user.id }).sort({ dateReported: -1 });
            return res.json(complaints);
        }

        
        const complaints = await Complaint.find().sort({ dateReported: -1 });
        res.json(complaints);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
