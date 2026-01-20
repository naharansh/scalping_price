const { generateText } = require('ai');
const { openai } = require('@ai-sdk/openai');

async function getResponse(prompt) {
    const result = await generateText({
        model: openai('gpt-4o-mini', {
            apiKey: process.env.OPENAI_API_KEY
        }),
        prompt: prompt
    });
  
    return result.text;
}

module.exports = { getResponse };
