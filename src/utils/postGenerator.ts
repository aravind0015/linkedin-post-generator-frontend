import { PostOptions, GeneratedPost } from '../types';

const toneTemplates = {
  professional: {
    starters: [
      "In today's rapidly evolving business landscape,",
      "As industry leaders, we must recognize that",
      "The data speaks for itself:",
      "After years of experience in this field,",
      "Industry research reveals that"
    ],
    structures: [
      "insight + statistics + call to action",
      "question + explanation + conclusion",
      "story + lesson learned + application"
    ]
  },
  casual: {
    starters: [
      "Here's something I've been thinking about:",
      "Quick thought on",
      "Anyone else notice that",
      "Hot take:",
      "Unpopular opinion:"
    ],
    structures: [
      "observation + personal experience + question",
      "story + insight + engagement ask",
      "trend + opinion + discussion starter"
    ]
  },
  inspirational: {
    starters: [
      "Every challenge is an opportunity to",
      "The journey to success isn't always",
      "What if I told you that",
      "The most successful people I know",
      "Behind every breakthrough is"
    ],
    structures: [
      "challenge + transformation + motivation",
      "story + lesson + inspiration",
      "belief + evidence + encouragement"
    ]
  },
  educational: {
    starters: [
      "Let me break down",
      "Here's what most people don't know about",
      "The secret to",
      "3 things I wish I knew about",
      "The complete guide to"
    ],
    structures: [
      "problem + solution + steps",
      "myth + truth + explanation",
      "tips + examples + resources"
    ]
  }
};

const ctaTemplates = {
  'Ask a question': [
    "What's your experience with this?",
    "How do you handle similar situations?",
    "What are your thoughts?",
    "Have you encountered this challenge?",
    "What would you add to this list?"
  ],
  'Share experience': [
    "Share your story in the comments!",
    "I'd love to hear your perspective.",
    "Drop your experience below.",
    "Tell us about your journey!",
    "What's worked for you?"
  ],
  'Connect/Follow': [
    "Follow for more insights like this.",
    "Connect with me for more content.",
    "Ring the bell for notifications.",
    "Join the conversation!",
    "Let's connect and share ideas."
  ],
  'Visit website': [
    "Learn more at our website.",
    "Check out the full guide.",
    "Get the complete resource.",
    "Download our free guide.",
    "Explore our solutions."
  ],
  'No CTA': []
};

const hashtagSets = {
  business: ['#Business', '#Leadership', '#Innovation', '#Growth', '#Strategy'],
  tech: ['#Technology', '#Innovation', '#DigitalTransformation', '#AI', '#Tech'],
  career: ['#CareerDevelopment', '#ProfessionalGrowth', '#Leadership', '#Success', '#Networking'],
  marketing: ['#Marketing', '#DigitalMarketing', '#ContentMarketing', '#SocialMedia', '#Branding'],
  general: ['#Professional', '#Growth', '#Success', '#Business', '#Leadership']
};

function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function generateHashtags(topic: string, count: number): string[] {
  const topicLower = topic.toLowerCase();
  let selectedSet = hashtagSets.general;
  
  if (topicLower.includes('tech') || topicLower.includes('ai') || topicLower.includes('software')) {
    selectedSet = hashtagSets.tech;
  } else if (topicLower.includes('career') || topicLower.includes('job') || topicLower.includes('work')) {
    selectedSet = hashtagSets.career;
  } else if (topicLower.includes('marketing') || topicLower.includes('brand') || topicLower.includes('content')) {
    selectedSet = hashtagSets.marketing;
  } else if (topicLower.includes('business') || topicLower.includes('startup') || topicLower.includes('entrepreneur')) {
    selectedSet = hashtagSets.business;
  }
  
  // Select specified number of hashtags
  const shuffled = [...selectedSet].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, selectedSet.length));
}

function generatePostContent(options: PostOptions, variation: number): string {
  const { topic, tone, audience, length, cta } = options;
  const toneData = toneTemplates[tone as keyof typeof toneTemplates] || toneTemplates.professional;
  
  const starter = getRandomElement(toneData.starters);
  const structure = getRandomElement(toneData.structures);
  
  let content = '';
  
  // Generate content based on variation
  switch (variation) {
    case 1:
      content = `${starter} ${topic}.

${audience === 'general' ? 'Everyone' : `${audience.charAt(0).toUpperCase() + audience.slice(1)}`} should understand that this isn't just a trend—it's a fundamental shift that's reshaping how we think about success.

Here's what I've learned:

• The key is to start small and iterate quickly
• Focus on value creation over perfection  
• Build genuine relationships, not just connections
• Consistency beats intensity every time

The companies that thrive are those that adapt fastest to change.`;
      break;
      
    case 2:
      content = `🔥 ${topic} is changing everything.

But here's what most people miss:

It's not about having all the answers.
It's about asking better questions.

Last week, I saw a ${audience === 'general' ? 'professional' : audience} completely transform their approach by simply shifting their perspective.

The result? 
→ Better outcomes
→ Increased confidence  
→ Stronger relationships
→ Sustainable growth

Sometimes the smallest changes create the biggest impact.`;
      break;
      
    default:
      content = `Quick story about ${topic}:

${audience === 'general' ? 'Someone' : `A ${audience}`} recently told me they were struggling with this exact challenge.

Here's what worked:

1️⃣ Started with clarity on the end goal
2️⃣ Broke it down into manageable steps
3️⃣ Focused on progress, not perfection
4️⃣ Celebrated small wins along the way

The transformation was remarkable.

Remember: Success isn't about being perfect. It's about being persistent.`;
  }
  
  // Adjust length
  if (length === 'short') {
    content = content.split('\n\n')[0] + '\n\n' + content.split('\n\n').slice(-1)[0];
  } else if (length === 'long') {
    content += '\n\nP.S. This approach has helped countless professionals achieve breakthrough results. The principles are simple, but the impact is profound.';
  }
  
  // Add CTA
  if (cta && cta !== 'No CTA') {
    const ctaOptions = ctaTemplates[cta as keyof typeof ctaTemplates] || [];
    if (ctaOptions.length > 0) {
      content += '\n\n' + getRandomElement(ctaOptions);
    }
  }
  
  // Add hashtags
  if (options.hashtags) {
    const tags = generateHashtags(topic, options.hashtagCount);
    content += '\n\n' + tags.join(' ');
  }
  
  return content;
}

export function generateLinkedInPosts(options: PostOptions): GeneratedPost[] {
  const posts: GeneratedPost[] = [];
  
  for (let i = 1; i <= options.postCount; i++) {
    const content = generatePostContent(options, i);
    const engagementTypes = ['High engagement potential', 'Great for discussion', 'Perfect for sharing'];
    
    posts.push({
      id: `post-${i}`,
      content,
      engagement: engagementTypes[(i - 1) % engagementTypes.length]
    });
  }
  
  return posts;
}