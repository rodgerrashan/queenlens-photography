/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: 'https://www.queenlens.lk',
    generateRobotsTxt: true,
    exclude: [
      '/admin/*',
      '/login',
      '/user/*',
      '/thank-you',
      '/home',
      '/faq',
    ],
    robotsTxtOptions: {
      policies: [
        {
          userAgent: '*',
          allow: '/',
          disallow: ['/admin/', '/private/', '/login/', '/user/'],
        },
      ],
    },
  };
