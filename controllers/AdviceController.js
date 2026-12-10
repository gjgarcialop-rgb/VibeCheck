// Get a short advice message from the external Advice Slip service.
async function getAdvice(req, res) {
    try {
        const response = await fetch(
            'https://api.adviceslip.com/advice'
        );

        const data = await response.json();

        res.status(200).json(data.slip);
    } catch (error) {
        console.error('Advice error:', error);

        res.status(500).json({
            error: 'Failed to retrieve advice'
        });
    }
}

module.exports = {
    getAdvice
};
