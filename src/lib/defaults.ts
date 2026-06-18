// Built-in FlashCut content. Used as fallback when a Payload collection/global
// is empty, and as the source data for the seed script. Editing content in the
// Payload admin overrides these.

export const heroDefaults = {
  badge: '⚡️ Now in early access',
  headline: 'Watch less. Know more.',
  highlight: 'Know more.',
  subheadline:
    'FlashCut turns any video into a crisp, readable summary in seconds. Paste a YouTube link or upload a file — get the gist, the chapters, and the key moments without the scrubbing.',
  primaryCtaLabel: 'Join the waitlist',
  primaryCtaHref: '#waitlist',
  secondaryCtaLabel: 'Try the live demo',
  secondaryCtaHref: '#demo',
}

export const featuresDefaults = [
  {
    title: 'Paste a link, get the gist',
    description: 'Drop any YouTube URL and FlashCut reads the whole thing for you — no sign-in, no scrubbing.',
    emoji: '🔗',
    span: 'wide',
  },
  {
    title: 'Upload your own',
    description: 'Got a recording, lecture, or meeting? Upload it and get a clean summary back.',
    emoji: '🎬',
    span: 'normal',
  },
  {
    title: 'Smart chapters',
    description: 'Auto-split into chapters so you can jump straight to the part you care about.',
    emoji: '🔖',
    span: 'normal',
  },
  {
    title: 'Key moments, pulled out',
    description: 'The quotes, numbers, and decisions that matter — surfaced, not buried.',
    emoji: '✨',
    span: 'wide',
  },
  {
    title: 'Export anywhere',
    description: 'Copy as Markdown, send to PDF, or share a link. Your notes, your way.',
    emoji: '📤',
    span: 'normal',
  },
  {
    title: 'Built for speed',
    description: 'A 45-minute video summarized before your coffee gets cold.',
    emoji: '⚡️',
    span: 'normal',
  },
  {
    title: 'Reads any language',
    description: 'Summarize a video in one language and read the gist in yours.',
    emoji: '🌍',
    span: 'normal',
  },
]

export const howItWorksDefaults = {
  heading: 'From video to gist in three taps',
  subheading: 'No setup, no fluff. FlashCut does the watching so you can do the knowing.',
  steps: [
    { emoji: '📥', title: 'Drop it in', description: 'Paste a YouTube link or upload a video file.' },
    { emoji: '🤖', title: 'FlashCut reads it', description: 'We transcribe and distill it into the essentials.' },
    { emoji: '📖', title: 'Read the gist', description: 'Get a summary, chapters, and key moments in seconds.' },
  ],
}

export const plansDefaults = [
  {
    name: 'Free',
    tagline: 'For the curious',
    priceMonthly: 0,
    priceYearly: 0,
    highlighted: false,
    ctaLabel: 'Start free',
    features: [
      { text: '10 summaries / month' },
      { text: 'YouTube links' },
      { text: 'Short summaries' },
    ],
    order: 0,
  },
  {
    name: 'Pro',
    tagline: 'For everyday viewers',
    priceMonthly: 12,
    priceYearly: 9,
    highlighted: true,
    ctaLabel: 'Go Pro',
    features: [
      { text: '200 summaries / month' },
      { text: 'Links + file uploads' },
      { text: 'Short, detailed & chapter modes' },
      { text: 'Export to Markdown & PDF' },
      { text: 'No wait queue' },
    ],
    order: 1,
  },
  {
    name: 'Studio',
    tagline: 'For teams & creators',
    priceMonthly: 39,
    priceYearly: 31,
    highlighted: false,
    ctaLabel: 'Get Studio',
    features: [
      { text: 'Unlimited summaries' },
      { text: 'Everything in Pro' },
      { text: 'Custom summary prompts' },
      { text: 'Team seats' },
      { text: 'API access' },
    ],
    order: 2,
  },
]

export const faqsDefaults = [
  {
    question: 'Which videos can I summarize?',
    answer: 'Any public YouTube link, plus your own uploaded files (MP4, MOV, and more). If it has speech, FlashCut can summarize it.',
  },
  {
    question: 'How accurate are the summaries?',
    answer: 'FlashCut transcribes the audio and distills the substance — the claims, numbers, and decisions. You always get the key moments with timestamps so you can verify.',
  },
  {
    question: 'How long does it take?',
    answer: 'Most videos summarize in well under a minute. A 45-minute talk is usually done before your coffee gets cold.',
  },
  {
    question: 'Do I need an account to try it?',
    answer: 'Nope. Paste a link into the live demo on this page and see it work right away.',
  },
  {
    question: 'Can I export my summaries?',
    answer: 'Yes — copy as Markdown, save as PDF, or share a link. On Pro and Studio you get every export option.',
  },
]

export const footerDefaults = {
  tagline: 'FlashCut turns long videos into short reads.',
  links: [
    { label: 'Features', href: '#features' },
    { label: 'How it works', href: '#how' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
  ],
  socials: [
    { label: 'X', href: '#' },
    { label: 'GitHub', href: '#' },
    { label: 'YouTube', href: '#' },
  ],
  copyright: '© FlashCut. All rights reserved.',
}
