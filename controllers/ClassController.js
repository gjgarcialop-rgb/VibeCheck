const ClassModel = require('../models/ClassModel');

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