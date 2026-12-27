// Blog page: same theme, plus the base reset it was designed with.
const home = require('./tailwind.config.js');

module.exports = { ...home, content: ['./blog.html'], corePlugins: { preflight: true } };
