const Parser = require('rss-parser');
const { RSSSource, Article, Log, Category, sequelize } = require('../models');

const parser = new Parser();

async function fetchRSS() {
  try {
    console.log('Starting RSS Fetcher...');
    await sequelize.authenticate();

    const sources = await RSSSource.findAll({ where: { active: true } });
    
    for (const source of sources) {
      try {
        console.log(`Fetching: ${source.name}`);
        const feed = await parser.parseURL(source.url);

        for (const item of feed.items) {
          // Check for duplicate
          const exists = await Article.findOne({ where: { source_url: item.link } });
          if (exists) continue;

          // Store raw content for AI processing
          // Status 'draft' means it needs AI processing or manual review
          await Article.create({
            title: item.title,
            slug: 'temp-' + Date.now() + '-' + Math.floor(Math.random() * 1000), // Temporary slug
            content: item.content || item.contentSnippet || "", 
            source_url: item.link,
            status: 'draft', 
            is_ai_generated: false,
            category_id: source.category_id,
            published_at: new Date(item.pubDate || Date.now())
          });
          
          console.log(`Saved draft: ${item.title}`);
        }
      } catch (err) {
        console.error(`Error fetching ${source.name}:`, err.message);
        await Log.create({ type: 'error', message: `RSS Error (${source.name}): ${err.message}` });
      }
    }
    
    await Log.create({ type: 'info', message: 'RSS Fetch completed successfully' });
    console.log('RSS Fetch completed.');
  } catch (error) {
    console.error('RSS Fetcher Fatal Error:', error);
    await Log.create({ type: 'error', message: `RSS Fatal Error: ${error.message}` });
  } finally {
    // If running as standalone script, close connection
    // sequelize.close(); 
    // Commented out close() because in some environments we might want to keep pool open if reused, 
    // but for CRON it should close.
    process.exit(0);
  }
}

fetchRSS();
