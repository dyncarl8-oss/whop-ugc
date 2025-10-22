import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const geminiService = {
  async generateScripts(product) {
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

      const prompt = `You are a UGC ad script expert. Create 5 high-converting UGC ad scripts.

PRODUCT:
Name: ${product.name}
Description: ${product.description || 'No description provided'}
Price: $${product.price || 'N/A'}
Niche: ${product.niche || 'General'}

REQUIREMENTS:
- Hook in first 3 seconds (pattern interrupt)
- 60-80 words total
- Conversational tone
- Structure: Pain → Solution → Proof → CTA
- No buzzwords
- Each script should have a different emotional angle

OUTPUT JSON (respond ONLY with valid JSON, no markdown):
{
  "scripts": [
    {
      "id": 1,
      "hook": "First 3 seconds text",
      "body": "Full script 60-80 words",
      "cta": "Call to action",
      "emotion": "excited|skeptical|relieved|urgent|curious"
    }
  ]
}`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      let text = response.text();

      // Clean up response - remove markdown code blocks if present
      text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

      const parsed = JSON.parse(text);
      
      // Calculate word count for each script
      if (parsed.scripts) {
        parsed.scripts = parsed.scripts.map(script => ({
          ...script,
          length_words: script.body.split(/\s+/).length
        }));
      }

      return parsed.scripts;
    } catch (error) {
      console.error('Error generating scripts:', error);
      throw new Error('Failed to generate scripts: ' + error.message);
    }
  }
};

