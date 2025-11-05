import Anthropic from '@anthropic-ai/sdk';
import { SettingsModel } from './models';

export async function getClaudeRecommendations(
  userPreferences: {
    recipient?: string;
    occasion?: string;
    budget?: string;
    interests?: string;
    age?: string;
    relationship?: string;
  },
  locale: 'en' | 'es'
): Promise<string> {
  const settings = SettingsModel.get();
  const apiKey = settings?.claude_api_key;

  if (!apiKey) {
    throw new Error('Claude API key not configured');
  }

  const anthropic = new Anthropic({
    apiKey: apiKey,
  });

  const prompt = locale === 'en'
    ? `You are a helpful gift recommendation assistant. Based on the following information, suggest 3-5 specific gift ideas with brief explanations.

Recipient: ${userPreferences.recipient || 'Not specified'}
Occasion: ${userPreferences.occasion || 'Not specified'}
Budget: ${userPreferences.budget || 'Not specified'}
Interests: ${userPreferences.interests || 'Not specified'}
Age: ${userPreferences.age || 'Not specified'}
Relationship: ${userPreferences.relationship || 'Not specified'}

Please provide specific, thoughtful gift recommendations. Format your response as a numbered list with each item having a title and a brief 1-2 sentence explanation.`
    : `Eres un asistente útil de recomendaciones de regalos. Basándote en la siguiente información, sugiere de 3 a 5 ideas de regalo específicas con breves explicaciones.

Destinatario: ${userPreferences.recipient || 'No especificado'}
Ocasión: ${userPreferences.occasion || 'No especificado'}
Presupuesto: ${userPreferences.budget || 'No especificado'}
Intereses: ${userPreferences.interests || 'No especificado'}
Edad: ${userPreferences.age || 'No especificado'}
Relación: ${userPreferences.relationship || 'No especificado'}

Por favor proporciona recomendaciones de regalo específicas y consideradas. Formatea tu respuesta como una lista numerada con cada elemento teniendo un título y una breve explicación de 1-2 oraciones.`;

  const message = await anthropic.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
  });

  const content = message.content[0];
  if (content.type === 'text') {
    return content.text;
  }

  throw new Error('Unexpected response from Claude');
}
