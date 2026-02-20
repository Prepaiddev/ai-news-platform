const { Article, Setting, Log, sequelize } = require('../models');
const OpenAI = require('openai');
const slugify = require('slugify');

async function generateAIContent() {
  try {
    console.log('Starting AI Content Generator...');
    await sequelize.authenticate();

    const setting = await Setting.findOne();
    if (!setting || !setting.openai_api_key) {
      console.log('OpenAI API Key not configured.');
      return;
    }

    const openai = new OpenAI({ apiKey: setting.openai_api_key });

    // Fetch drafts that are NOT AI generated yet
    const drafts = await Article.findAll({
      where: {
        status: 'draft',
        is_ai_generated: false
      },
      limit: 5 // Process 5 at a time to avoid rate limits
    });

    for (const draft of drafts) {
      try {
        console.log(`Processing draft: ${draft.title}`);
        
        const prompt = `
          You are a professional SEO news editor.
          Rewrite and expand the following content into a fully original, high-authority article.
          
          Requirements:
          - 900–1200 words
          - Clear H2 and H3 headings
          - Bullet points where relevant
          - FAQ section (3–5 questions)
          - Conclusion
          - Professional tone
          - Avoid plagiarism
          - Optimize for SEO
          
          Also generate:
          - Meta title (60 chars max)
          - Meta description (155 chars max)
          - 10 SEO keywords (comma separated)
          - Suggested tags
          - URL slug
          - Image alt text
          - Twitter snippet (280 chars)
          
          Content:
          ${draft.content || draft.excerpt}
          
          Return JSON structured response ONLY:
          {
            "title": "New Title",
            "content": "Full HTML content with H2/H3 tags...",
            "excerpt": "Short summary...",
            "slug": "url-slug",
            "meta_title": "...",
            "meta_description": "...",
            "keywords": ["key1", "key2"],
            "image_alt": "...",
            "faq": [{"question": "...", "answer": "..."}]
          }
        `;

        const completion = await openai.chat.completions.create({
          messages: [{ role: "system", content: "You are a helpful assistant that outputs JSON." }, { role: "user", content: prompt }],
          model: "gpt-4-1106-preview", // Use a capable model
          response_format: { type: "json_object" }
        });

        const aiResponse = JSON.parse(completion.choices[0].message.content);
        
        // Update Article
        draft.title = aiResponse.title;
        draft.content = aiResponse.content;
        draft.excerpt = aiResponse.excerpt;
        draft.slug = slugify(aiResponse.slug, { lower: true, strict: true });
        draft.meta_title = aiResponse.meta_title;
        draft.meta_description = aiResponse.meta_description;
        draft.meta_keywords = aiResponse.keywords; // Store as JSON
        draft.image_alt = aiResponse.image_alt;
        draft.schema_json = JSON.stringify(aiResponse.faq); // Store FAQ as schema/JSON
        draft.is_ai_generated = true;
        
        if (setting.auto_publish) {
            draft.status = 'published';
            draft.published_at = new Date();
        }

        await draft.save();
        console.log(`Article generated and saved: ${draft.title}`);

      } catch (err) {
        console.error(`Error processing draft ${draft.id}:`, err.message);
        await Log.create({ type: 'error', message: `AI Gen Error (ID ${draft.id}): ${err.message}` });
      }
    }
    
    await Log.create({ type: 'info', message: 'AI Generator completed successfully' });
    console.log('AI Generator completed.');
    
  } catch (error) {
    console.error('AI Generator Fatal Error:', error);
    await Log.create({ type: 'error', message: `AI Gen Fatal Error: ${error.message}` });
  } finally {
      process.exit(0);
  }
}

generateAIContent();
