const Parser = require('rss-parser');
const { TrendingKeyword, Category, Log, sequelize } = require('../models');

const parser = new Parser();

async function fetchTrends() {
  try {
    console.log('Fetching Google Trends...');
    await sequelize.authenticate();

    const feedUrl = 'https://trends.google.com/trends/trendingsearches/daily/rss?geo=US';
    const feed = await parser.parseURL(feedUrl);

    for (const item of feed.items) {
      try {
        const keyword = item.title;
        const exists = await TrendingKeyword.findOne({ where: { keyword } });
        if (exists) {
          exists.score += 1;
          await exists.save();
        } else {
          // Assign random category or logic based on keywords (simple implementation: category_id 1)
          await TrendingKeyword.create({ keyword, category_id: 1, score: 1 });
        }
      } catch (err) {
        console.error(`Error saving keyword ${item.title}:`, err.message);
      }
    }
    
    await Log.create({ type: 'info', message: 'Trends Fetch completed successfully' });
    console.log('Trends Fetch completed.');
  } catch (error) {
    console.error('Trends Fetch Fatal Error:', error);
    await Log.create({ type: 'error', message: `Trends Fetch Fatal Error: ${error.message}` });
  } finally {
      process.exit(0);
  }
}

fetchTrends();
