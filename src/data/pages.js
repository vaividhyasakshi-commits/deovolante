// Paths also define which folders are generated in dist/ for direct visits.
export const pages = {
  '/': [
    'UK Digital Marketing Agency',
    'Grow your UK business with Deovolante Media. Our team brings Google Ads, paid social, SEO, video and web design together to generate enquiries and sales.',
  ],
  '/about/': [
    'About us',
    'Meet the UK-led team behind Deovolante Media and see how we plan campaigns around your business goals.',
  ],
  '/services/': [
    'Digital marketing services',
    'Explore Google Ads, paid social, SEO, video, influencer marketing, website design and connected TV for UK businesses.',
  ],
  '/industries/': [
    'Industries',
    'Explore marketing campaigns for hospitality, retail, health, B2B, property and professional services across the UK.',
  ],
  '/our-approach/': [
    'Our approach',
    'Explore the first 90 days of a marketing campaign, from the initial audit and media plan to launch and optimisation.',
  ],
  '/work-with-us/': [
    'Work with us',
    'Compare Launch, Scale and Enterprise plans and find the right level of marketing support for your business.',
  ],
  '/contact/': [
    'Contact us',
    'Contact Deovolante Media by phone or email, or request a strategy call with our UK team.',
  ],
}
export function pageMeta(pathname) {
  const path = pathname.endsWith('/') ? pathname : pathname + '/'
  const [name, description] = pages[path] || ['Page not found', 'Return to Deovolante Media.']
  const title = path === '/' ? 'Deovolante Media | ' + name : name + ' | Deovolante Media'
  return { title, description }
}
