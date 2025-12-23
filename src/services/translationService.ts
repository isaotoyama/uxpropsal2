interface TranslationContent {
  title: string;
  summary: string;
  content: string;
}

class TranslationService {
  private apiKey: string | undefined;

  constructor() {
    this.apiKey = import.meta.env.VITE_OPENAI_API_KEY?.trim();
    console.log('🔧 TranslationService initialized');
    console.log('🔑 Raw env value:', import.meta.env.VITE_OPENAI_API_KEY);
    console.log('🔑 Processed API key exists:', !!this.apiKey);
    console.log('🔑 API key length:', this.apiKey?.length || 0);
    console.log('🔑 API key starts with sk-:', this.apiKey?.startsWith('sk-'));
  }

  async translateToJapanese(content: TranslationContent): Promise<TranslationContent> {
    console.log('🌐 translateToJapanese called');
    
    // Check if API key exists and is valid
    if (!this.apiKey || 
        this.apiKey === 'your_openai_api_key_here' || 
        this.apiKey === 'your_valid_openai_api_key_here' ||
        !this.apiKey.startsWith('sk-') ||
        this.apiKey.length < 20) {
      console.error('❌ Invalid or missing OpenAI API key');
      console.error('Current key:', this.apiKey);
      throw new Error('OpenAI API key is required for translation');
    }

    return await this.callOpenAI(content, 'ja');
  }

  async translateToEnglish(content: TranslationContent): Promise<TranslationContent> {
    console.log('🌐 translateToEnglish called');
    
    if (!this.apiKey || this.apiKey === 'your_openai_api_key_here' || !this.apiKey.startsWith('sk-')) {
      console.error('❌ Invalid or missing OpenAI API key');
      throw new Error('OpenAI API key is required for translation');
    }

    return await this.callOpenAI(content, 'en');
  }

  private async callOpenAI(content: TranslationContent, targetLang: 'en' | 'ja'): Promise<TranslationContent> {
    console.log('🤖 Making OpenAI API call...');
    console.log('🎯 Target language:', targetLang);
    console.log('🔑 Using API key:', this.apiKey?.substring(0, 15) + '...');

    const isToJapanese = targetLang === 'ja';
    
    const systemPrompt = isToJapanese 
      ? `You are a professional translator specializing in UX/UI design content. Translate the following English text to natural, professional Japanese.

CRITICAL RULES:
- Translate COMPLETELY and NATURALLY to Japanese
- Do NOT add prefixes like "（日本語版）" or suffixes
- Use professional Japanese business language
- Maintain the original meaning and technical accuracy
- Provide COMPLETE translations, not partial ones

Example of good translation:
English: "In shipping, for example, it might cost $1 to send a package from China to your local post office. But it can cost $20 to bring it to your home."
Japanese: "例えば国際物流では、中国から地元の郵便局まで荷物を送るのに1ドル程度しかかからない場合があります。しかし、その荷物を郵便局から自宅まで届けるには、その20倍のコストが発生することもあります。"

Translate EVERYTHING completely and naturally.`
      : `You are a professional translator specializing in UX/UI design content. Translate the following Japanese text to natural, professional English. Maintain the original meaning and tone. Do NOT add any prefixes or suffixes.`;

    const userPrompt = `Translate the following content to ${isToJapanese ? 'Japanese' : 'English'}. Provide COMPLETE translations without any prefixes or suffixes.

TITLE: ${content.title}

SUMMARY: ${content.summary}

CONTENT: ${content.content}

Respond with ONLY the translations in this exact format:
TITLE: [complete translated title]
SUMMARY: [complete translated summary]
CONTENT: [complete translated content]`;

    console.log('📤 Sending to OpenAI...');
    console.log('📝 System prompt:', systemPrompt.substring(0, 200) + '...');
    console.log('📝 User prompt:', userPrompt.substring(0, 300) + '...');

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          temperature: 0.3,
          max_tokens: 4000
        })
      });

      console.log('📡 OpenAI response status:', response.status);
      console.log('📡 OpenAI response ok:', response.ok);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ OpenAI API Error Response:', errorText);
        throw new Error(`OpenAI API error: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      console.log('📦 OpenAI response data:', data);

      if (!data.choices || !data.choices[0] || !data.choices[0].message) {
        console.error('❌ Invalid OpenAI response structure:', data);
        throw new Error('Invalid response structure from OpenAI');
      }

      const translatedText = data.choices[0].message.content;
      console.log('📝 Raw OpenAI response:');
      console.log(translatedText);

      // Parse the response more carefully
      const lines = translatedText.split('\n');
      let translatedTitle = content.title;
      let translatedSummary = content.summary;
      let translatedContent = content.content;

      let currentSection = '';
      let contentLines: string[] = [];

      for (const line of lines) {
        if (line.startsWith('TITLE:')) {
          translatedTitle = line.replace('TITLE:', '').trim();
          currentSection = 'title';
        } else if (line.startsWith('SUMMARY:')) {
          translatedSummary = line.replace('SUMMARY:', '').trim();
          currentSection = 'summary';
        } else if (line.startsWith('CONTENT:')) {
          translatedContent = line.replace('CONTENT:', '').trim();
          currentSection = 'content';
          contentLines = [translatedContent];
        } else if (currentSection === 'content' && line.trim()) {
          contentLines.push(line);
        }
      }

      // Join content lines if we have multiple
      if (contentLines.length > 1) {
        translatedContent = contentLines.join('\n');
      }

      console.log('✅ Parsed translations:');
      console.log('📝 Title:', translatedTitle);
      console.log('📝 Summary:', translatedSummary.substring(0, 100) + '...');
      console.log('📝 Content:', translatedContent.substring(0, 200) + '...');

      return {
        title: translatedTitle,
        summary: translatedSummary,
        content: translatedContent
      };

    } catch (error) {
      console.error('❌ OpenAI API call failed:', error);
      throw error;
    }
  }
}

export const translationService = new TranslationService();