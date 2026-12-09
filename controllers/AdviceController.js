async function getAdvices(req, res) {
    try {
        const response = await fetch(
            'https://api.adviceslip.com/advices'
        )
        const data = await response.json();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({
            error: 'Failed to retrieve advices'
        });
    }
    }


module.exports = {
    getAdvices
};
