export interface Post {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
  imageHint: string;
}

const posts: Post[] = [
  {
    slug: 'the-art-of-slow-living',
    title: 'The Art of Slow Living',
    date: '2024-05-15',
    excerpt: 'In a world that glorifies "busy", discover the profound beauty of slowing down, savoring the moment, and living with intention.',
    content: `In a world that never seems to stop, the concept of "slow living" feels like a quiet rebellion. It is not about living in slow motion, but rather about a conscious choice to live better, not faster. It's about savoring the small joys, cultivating mindfulness, and creating a life that is rich with meaning, not just filled with tasks.

The journey to a slower life begins with a simple shift in mindset. It’s about reclaiming your time and energy from the relentless demands of modern life. Start by identifying what truly matters to you. What brings you joy? What makes you feel alive? By focusing on these core values, you can begin to strip away the non-essential, creating space for what truly nourishes your soul.

One of the cornerstones of slow living is mindfulness. This means being fully present in the moment, whether you're enjoying a cup of tea, taking a walk in nature, or engaging in a heartfelt conversation. Put away the distractions, and allow yourself to fully experience the world around you. You might be surprised at the beauty you've been missing.

Ultimately, slow living is a personal journey. There is no one-size-fits-all approach. It's about designing a life that feels authentic and fulfilling to you. It's about choosing quality over quantity, connection over consumption, and presence over productivity. It is, in essence, the art of being.`,
    image: 'https://placehold.co/600x400.png',
    imageHint: 'serene landscape',
  },
  {
    slug: 'a-love-letter-to-paris',
    title: 'A Love Letter to Paris',
    date: '2024-04-22',
    excerpt: 'Wandering through the charming streets of Paris, where every cobblestone seems to whisper a story of art, romance, and history.',
    content: `Paris is more than a city; it's a feeling. It's the scent of freshly baked croissants wafting from a boulangerie, the soft glow of street lamps on a rainy evening, the murmur of conversation spilling from a crowded bistro. To walk through Paris is to walk through a living museum, a city that wears its history with an effortless grace.

My favorite Parisian pastime is simply to wander. To get lost in the labyrinthine streets of Le Marais, to stumble upon a hidden courtyard, or to browse the bouquinistes along the Seine. Each arrondissement has its own unique character, its own rhythm. From the artistic soul of Montmartre to the intellectual heart of the Latin Quarter, Paris is a city of a thousand villages.

The city's beauty is not just in its grand monuments like the Eiffel Tower or the Louvre. It's in the details: the intricate ironwork of a balcony, the vibrant flowers spilling from a window box, the elegant script of a shop sign. It’s a city that invites you to look closer, to appreciate the small moments of beauty that are woven into the fabric of daily life.

To me, Paris is a constant source of inspiration. It’s a reminder to seek out beauty, to live with passion, and to always, always leave room for a little romance. It's a city that captures your heart and never truly lets it go.`,
    image: 'https://placehold.co/600x400.png',
    imageHint: 'paris street',
  },
  {
    slug: 'the-comfort-of-a-good-book',
    title: 'The Comfort of a Good Book',
    date: '2024-03-10',
    excerpt: 'Exploring the magic of getting lost in a good book, and how literature can be a sanctuary in our hectic lives.',
    content: `There are few pleasures as simple and as profound as getting lost in a good book. In a world of constant notifications and digital noise, a book offers a quiet refuge, a sanctuary for the mind and soul. It’s an invitation to step out of your own life and into another world, to walk in someone else's shoes, and to see the world through different eyes.

A book is a patient friend. It waits for you, ready to pick up where you left off, offering comfort, wisdom, and escape. The physical act of reading—the feel of the paper, the scent of the pages, the weight of the book in your hands—is a sensory experience that grounds you in the present moment.

Literature has the power to connect us to our shared human experience. Through stories, we can explore the depths of love, loss, joy, and sorrow. We find pieces of ourselves in characters created centuries ago, and we realize that we are not alone in our struggles and our dreams. This connection is a powerful reminder of our shared humanity.

So, the next time you feel overwhelmed by the pace of life, I invite you to pick up a book. Allow yourself to be transported. Find comfort in the stories, find wisdom in the words, and find a quiet moment of peace in the simple act of reading.`,
    image: 'https://placehold.co/600x400.png',
    imageHint: 'open book',
  },
];

export function getPosts(): Post[] {
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find(post => post.slug === slug);
}
