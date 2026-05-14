// api/server.js
const { OpenAI } = require('openai');

exports.handler = async (event) => {
  const topic = "The Restroom Sign That Came Alive"; // Hardcode for now
  
  // Initialize OpenAI
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  try {
    const script = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { 
          role: 'system', 
          content: 'Write a 15-second script about [topic] with humor and relatable hooks. Include timestamps for audio sync.' 
        }
      ],
    });

    // Return the script as JSON
    return { 
      statusCode: 200, 
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ script: script.choices[0].message.content }) 
    };
  } catch (error) {
    return { statusCode: 500, body: JSON.stringify({ error: error.message }) };
  }
};

