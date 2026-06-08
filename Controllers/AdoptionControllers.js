const Adoption = require("../Models/AdoptionModels");

// Submit adoption application
const submitAdoption = async (req, res) => {
    try {
        const application = new Adoption(req.body);
        await application.save();
        res.status(201).json({ 
            message: "Application submitted successfully",
            application 
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all applications (Admin only)
const getApplications = async (req, res) => {
    try {
        const applications = await Adoption.find().sort({ createdAt: -1 });
        res.json(applications);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update application status (Admin only)
const updateApplicationStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const application = await Adoption.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        res.json(application);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    submitAdoption,
    getApplications,
    updateApplicationStatus,
};