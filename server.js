require('dotenv').config();
const express = require('express');
const axios = require('axios');

const app = express();
app.use(express.json());
app.use(express.static('.'));

const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages';

app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;
        const apiKey = process.env.ANTHROPIC_API_KEY;

        if (!apiKey) {
            return res.status(500).json({ error: 'Anthropic API key not found.' });
        }

        const response = await axios.post(
            CLAUDE_API_URL,
            {
                model: 'claude-3-opus-20240229',
                max_tokens: 1024,
                messages: [{ role: 'user', content: message }],
            },
            {
                headers: {
                    'x-api-key': apiKey,
                    'anthropic-version': '2023-06-01',
                    'content-type': 'application/json',
                },
            }
        );

        res.json({ response: response.data.content[0].text });
    } catch (error) {
        console.error('Error calling Claude API:', error.response ? error.response.data : error.message);
        res.status(500).json({ error: 'Failed to get response from Claude API.' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});