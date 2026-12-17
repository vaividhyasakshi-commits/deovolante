export const services = [
  [
    'Google Ads',
    'Reach buyers as they search for your products and services. We manage keywords, bids and landing pages, then track which searches turn into sales or enquiries.',
  ],
  [
    'Paid social',
    'Reach new audiences on Meta, TikTok and LinkedIn. We test different messages and formats, then direct more of your budget to the ads bringing in customers.',
  ],
  [
    'SEO & local search',
    'Help people discover you in search results and on Google Maps. We improve your website, write useful content and keep local listings consistent across locations.',
  ],
  [
    'Video & creative',
    'From the opening shot to the call to action, we plan, film and edit ad campaigns. Each cut is tailored to its channel, from vertical reels to widescreen films.',
  ],
  [
    'Influencer marketing',
    'Find creators whose audiences match your customers. We manage the brief, content approvals and tracking so you can see which partnerships generate interest and sales.',
  ],
  [
    'Websites & landing pages',
    'Give visitors a clear route from the first click to a booking or purchase. We design and build mobile-friendly pages with conversion tracking in place at launch.',
  ],
  [
    'Programmatic & connected TV',
    'Reach audiences across relevant websites and streaming TV. We plan placements, manage how often ads appear and measure the response across channels.',
  ],
]

export const sectors = [
  [
    'Hospitality & leisure',
    'hospitality',
    'Turn local searches into table reservations, room bookings and visits during quieter hours.',
  ],
  [
    'Retail & e-commerce',
    'retail',
    'Connect shopping ads and social campaigns to the products that bring in profitable orders.',
  ],
  [
    'Health & wellness',
    'health',
    'Help local clients find a class, compare services and book their first appointment.',
  ],
  [
    'B2B & enterprise',
    'enterprise',
    'Reach decision-makers and follow enquiries through to qualified sales opportunities.',
  ],
  [
    'Property & construction',
    'property',
    'Match local demand to the right development or service and generate viewing requests and quotes.',
  ],
  [
    'Professional services',
    'professional',
    'Show clients your expertise and make it easy to arrange an initial consultation.',
  ],
]

export const stages = [
  [
    'Discover',
    'Weeks 1–2',
    'Where are new customers coming from?',
    'We review your website, advertising and tracking alongside competitors and customer searches. You get a clear picture of what works and where you’re missing opportunities.',
  ],
  [
    'Plan',
    'Weeks 3–4',
    'Which channels deserve your budget?',
    'We agree the outcomes that matter, choose a channel mix and set a budget in pounds for each. You get a media plan, a creative brief and a launch calendar.',
  ],
  [
    'Launch',
    'Month 2',
    'What makes people take action?',
    'We launch the campaigns, check that calls and purchases are being recorded and compare the first results across audiences, ads and landing pages.',
  ],
  [
    'Optimise',
    'Month 3 onwards',
    'Where should the next pound go?',
    'We compare the cost and quality of new enquiries against sales. Your team sees what changed, where spend moved and what we’ll test next.',
  ],
]

export const plans = [
  [
    'Launch',
    'For a focused campaign',
    'Start with one or two channels, conversion tracking and a monthly performance report.',
  ],
  [
    'Scale',
    'For multi-channel growth',
    'Bring paid and organic search, social and video together with reviews every fortnight.',
  ],
  [
    'Enterprise',
    'For national campaigns',
    'Work with a dedicated account lead, live dashboards and quarterly reviews across locations.',
  ],
]

export const budgets = [
  'Under £2,500',
  '£2,500 – £10,000',
  '£10,000 – £50,000',
  '£50,000 – £250,000',
  'Over £250,000',
  'Not sure yet',
]
export const sizes = [
  '1–10 employees',
  '11–50 employees',
  '51–250 employees',
  '251–1,000 employees',
  'Over 1,000 employees',
]
export const timelines = ['As soon as possible', 'Within 3 months', '3–6 months', 'Just exploring']
export const phones = ['+44 7823 586668', '+44 7438 834332']
export const email = 'info@deovolante.com'

export function serviceSlug(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}
