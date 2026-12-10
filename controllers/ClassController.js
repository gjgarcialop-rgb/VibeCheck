// get all classes for students to select when submitting a rating.
const ClassModel = require('../models/ClassModel');

// Return the classes that students can select when submitting a rating.
async function getClasses(req,res) {
    try {
        const classes = await ClassModel.getAllClasses();

        res.status(200).json(classes);
    } catch (error) {
        res.status(500).json({
                    error: 'Failed to retrieve classes'
        });
    }
}

module.exports = {
    getClasses
};