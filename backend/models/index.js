const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  password_hash: {
    type: DataTypes.STRING,
    allowNull: false
  },
  role: {
    type: DataTypes.ENUM('admin', 'editor'),
    defaultValue: 'admin'
  }
}, {
  timestamps: true,
  updatedAt: false,
  createdAt: 'created_at'
});

const Category = sequelize.define('Category', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  slug: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  description: {
    type: DataTypes.STRING
  }
}, {
  timestamps: true,
  updatedAt: false,
  createdAt: 'created_at'
});

const Article = sequelize.define('Article', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  slug: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  excerpt: {
    type: DataTypes.TEXT
  },
  content: {
    type: DataTypes.TEXT('long')
  },
  featured_image: {
    type: DataTypes.STRING
  },
  image_alt: {
    type: DataTypes.STRING
  },
  meta_title: {
    type: DataTypes.STRING
  },
  meta_description: {
    type: DataTypes.STRING
  },
  meta_keywords: {
    type: DataTypes.JSON
  },
  schema_json: {
    type: DataTypes.TEXT('long')
  },
  status: {
    type: DataTypes.ENUM('draft', 'published'),
    defaultValue: 'draft'
  },
  source_url: {
    type: DataTypes.STRING
  },
  is_ai_generated: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  published_at: {
    type: DataTypes.DATE
  }
}, {
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

const RSSSource = sequelize.define('RSSSource', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  url: {
    type: DataTypes.STRING,
    allowNull: false
  },
  active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  timestamps: false
});

const TrendingKeyword = sequelize.define('TrendingKeyword', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  keyword: {
    type: DataTypes.STRING,
    allowNull: false
  },
  score: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
}, {
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

const Setting = sequelize.define('Setting', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  site_name: {
    type: DataTypes.STRING
  },
  logo: {
    type: DataTypes.STRING
  },
  openai_api_key: {
    type: DataTypes.STRING
  },
  adsense_header_code: {
    type: DataTypes.TEXT
  },
  adsense_sidebar_code: {
    type: DataTypes.TEXT
  },
  newsletter_embed_code: {
    type: DataTypes.TEXT
  },
  auto_publish: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  publishing_interval_minutes: {
    type: DataTypes.INTEGER,
    defaultValue: 60
  }
}, {
  timestamps: false
});

const Log = sequelize.define('Log', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  type: {
    type: DataTypes.STRING, // info, error, warning
    allowNull: false
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false
  }
}, {
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

// Relationships
Article.belongsTo(Category, { foreignKey: 'category_id' });
Category.hasMany(Article, { foreignKey: 'category_id' });

RSSSource.belongsTo(Category, { foreignKey: 'category_id' });
Category.hasMany(RSSSource, { foreignKey: 'category_id' });

TrendingKeyword.belongsTo(Category, { foreignKey: 'category_id' });
Category.hasMany(TrendingKeyword, { foreignKey: 'category_id' });

module.exports = {
  sequelize,
  User,
  Category,
  Article,
  RSSSource,
  TrendingKeyword,
  Setting,
  Log
};
