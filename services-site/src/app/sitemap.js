import { dynamicBlogPosts } from '@/data/blogData';
import { portfolioCaseStudies } from '@/data/portfolioData';

export default function sitemap() {
  const baseUrl = 'https://softgenz.kanniyakumarione.com';

  // We can hardcode the most important ones or read the directories
  const routes = [
    '',
    '/services',
    '/software-services',
    '/mobile-app-development',
    '/saas-mvp-development',
    '/api-integration-services',
    '/ui-ux-design-services',
    '/cloud-devops-maintenance',
    '/seo-services',
    '/ai-services',
    '/automation-services',
    '/portfolio',
    '/pricing',
    '/google-business',
    '/google-ads-services',
    '/meta-ads-services',
    '/logo-design-services',
    '/video-editing-services',
    '/photo-editing-services',
    '/photoshoot-services',
    '/faq',
    '/contact',
    '/careers',
    '/website-developer-in-nagercoil',
    '/digital-marketing-agency-nagercoil',
    '/hotel-resort-website-design-kanyakumari',
    '/ecommerce-website-developer-nagercoil',
    '/hospital-clinic-website-design-kanyakumari',
    '/google-business-profile-setup-in-kanyakumari',
    '/blog',
    '/website-cost-in-nagercoil-kanyakumari',
    '/how-to-rank-google-maps-nagercoil-kanyakumari',
    '/mobile-first-website-nagercoil',
    '/ai-automation-customer-service',
    '/how-to-grow-your-business-in-kanyakumari',
    '/custom-software-vs-excel',
    '/seo-strategies-services-businesses',
    '/data-annotation-services',
    '/alt-text-writing-services',
    '/accessibility-services',
    '/privacy-policy',
    '/about',
    '/terms-of-service',
    ...dynamicBlogPosts.map((p) => `/blog/${p.slug}`),
    ...portfolioCaseStudies.map((s) => `/portfolio/${s.slug}`),
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.8,
  }));
}
