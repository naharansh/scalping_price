const { getResponse } = require('../ai/ai');

exports.Chat = async (req, res) => {
  try {
    const { prompt } = req.body;
        if (!prompt) {
            return res.status(400).json({ error: 'Prompt is required' });
        }
    const response = await getResponse(prompt);

    res.json({
      success: true,
      data: response
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
