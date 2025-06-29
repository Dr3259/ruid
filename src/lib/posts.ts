export interface Post {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
  imageHint: string;
  category: string;
}

const posts: Post[] = [
  {
    slug: 'the-art-of-slow-living',
    title: '慢生活艺术',
    date: '2024-05-15',
    excerpt: '在一个崇尚“忙碌”的世界里，发现放慢脚步、品味当下、有意识地生活所带来的深刻之美。',
    content: `在一个似乎永不停歇的世界里，“慢生活”的概念像一场无声的抗议。它并非指行动迟缓，而是一种有意识的选择——追求更好的生活，而非更快。这意味着品味微小的喜悦，培养正念，并创造一个充满意义而非仅被任务填满的人生。\n\n通往更慢生活的旅程始于心态的简单转变。它关乎于从现代生活无休止的需求中，重新夺回你的时间和精力。首先，明确什么对你而言真正重要。什么能带给你快乐？什么让你感觉充满活力？通过专注于这些核心价值，你可以开始剥离那些非必要的东西，为真正滋养你灵魂的事物创造空间。\n\n慢生活的基石之一是正念。这意味着全然地活在当下，无论是在品茗、在自然中散步，还是在进行一次真诚的对话。放下干扰，让自己完全体验周遭的世界。你可能会惊讶于自己一直以来错过的美好。\n\n归根结底，慢生活是一段个人旅程，没有一成不变的模式。它关乎于设计一种让你感觉真实而充实的生活方式，选择质量而非数量，连接而非消费，以及当下而非效率。从本质上说，这是一种存在的艺术。`,
    image: 'https://placehold.co/600x400.png',
    imageHint: 'serene landscape',
    category: '生活感悟',
  },
  {
    slug: 'a-love-letter-to-paris',
    title: '致巴黎的一封情书',
    date: '2024-04-22',
    excerpt: '漫步在巴黎迷人的街道上，每一块鹅卵石似乎都在低语着艺术、浪漫与历史的故事。',
    content: `巴黎不仅仅是一座城市，它是一种感觉。是面包店飘出的新鲜牛角包香气，是雨夜里街灯的柔和光晕，是拥挤小酒馆里传出的低语交谈。漫步巴黎，就是穿行于一座活生生的博物馆，一座以从容优雅姿态承载其历史的城市。\n\n我在巴黎最爱的消遣就是漫无目的地闲逛。在玛莱区迷宫般的街道中迷失，偶然发现一个隐秘的庭院，或是在塞纳河畔浏览旧书摊。每个区都有其独特的个性与节奏。从蒙马特的艺术灵魂到拉丁区的知识心脏，巴黎是一座由千百个村庄组成的城市。\n\n这座城市的美，并不仅仅在于埃菲尔铁塔或卢浮宫这样的宏伟地标。它存在于细节之中：阳台精致的铁艺，窗台满溢的鲜花，店招优雅的字体。这是一座邀请你走近观察、欣赏融入日常生活肌理中微小之美的城市。\n\n对我而言，巴黎是灵感的永恒源泉。它提醒着我们去寻找美，去热情地生活，并且永远，永远为一点浪漫留出空间。这是一座能俘获你心，且永不真正放手的城市。`,
    image: 'https://placehold.co/600x400.png',
    imageHint: 'paris street',
    category: '行旅杂记',
  },
  {
    slug: 'the-comfort-of-a-good-book',
    title: '一本好书的慰藉',
    date: '2024-03-10',
    excerpt: '探索沉浸于一本好书的魔力，以及文学如何在喧嚣的生活中成为一片庇护所。',
    content: `世间少有像沉浸于一本好书这样简单而又深刻的乐趣。在一个充斥着持续通知和数字噪音的世界里，书籍提供了一个宁静的避难所，一个心灵的庇护之地。它邀请你走出自己的生活，进入另一个世界，穿上别人的鞋子，用不同的视角看待世界。\n\n书是一位耐心的朋友。它等待着你，随时准备从你离开的地方继续，给予安慰、智慧和逃离。阅读的物理行为——纸张的触感、书页的香气、书籍在手中的分量——是一种将你根植于当下的感官体验。\n\n文学拥有将我们与共同的人类经验相连接的力量。通过故事，我们可以探索爱、失、喜、悲的深处。我们在几个世纪前创造的角色身上找到自己的影子，并意识到在我们的挣扎与梦想中，我们并不孤单。这种连接有力地提醒着我们共同的人性。\n\n所以，下次当你感到被生活的节奏压得喘不过气时，我邀请你拿起一本书。让自己被带入其中。在故事中寻找慰藉，在文字中发现智慧，在简单的阅读行为中找到片刻的宁静。`,
    image: 'https://placehold.co/600x400.png',
    imageHint: 'open book',
    category: '读书笔记',
  },
  {
    slug: 'on-minimalism',
    title: '关于极简主义',
    date: '2024-02-18',
    excerpt: '极简主义不是关于拥有更少，而是关于为更多重要的东西腾出空间。',
    content: '极简主义作为一种生活方式，近年来受到了广泛的关注。但这不仅仅是清理你的衣柜或拥有一个全白的公寓。其核心是，极简主义是一种工具，可以帮助我们摆脱多余的束缚——无论是物质财富、混乱的日程安排还是破坏性的关系——从而专注于真正重要的事情。\n\n开始极简主义之旅可能会让人望而生畏。一个实际的方法是逐个房间进行。处理每个物品时，问问自己：“这个东西能为我的生活增添价值吗？”如果答案是否定的，就该放手了。这个过程不仅仅是整理，它是一次深刻的反思，反思我们的消费习惯以及我们与物质世界的关系。\n\n拥抱极简主义的好处远远超出了一个整洁的家。许多奉行这种生活方式的人报告说，他们的压力减少了，财务状况改善了，并且对生活中的非物质方面（如关系、爱好和个人成长）有了更深的欣赏。这是关于意向性地生活，而不是默认地生活。',
    image: 'https://placehold.co/600x400.png',
    imageHint: 'minimalist room',
    category: '生活感悟',
  },
  {
    slug: 'the-joy-of-cooking',
    title: '烹饪之乐',
    date: '2024-01-25',
    excerpt: '烹饪不仅仅是为了生存，它是一种创造、滋养和爱的行为。',
    content: '在快节奏的现代生活中，烹饪常常被视为一件苦差事——一天结束时必须完成的另一项任务。然而，如果我们转变视角，烹饪可以成为一种深刻的快乐和创造力的源泉。\n\n将简单的食材转变为一顿美味佳肴的行为本质上是变革性的。它调动我们所有的感官——香草的香气、蔬菜的鲜艳色彩、刀在砧板上的切菜声。这种感官体验可以将我们带入当下，成为一种活动冥想。\n\n为他人烹饪也是一种深刻的爱的行为。准备一餐饭是向他人表明你关心他们福祉的一种方式。分享一顿家常饭菜可以建立联系，创造持久的记忆。餐桌成为一个交流、欢笑和分享故事的地方。\n\n你不必成为一名美食厨师才能享受烹饪。从简单的食谱开始，专注于过程而不是完美。拥抱厨房里的不完美和实验。你会发现，烹饪的乐趣不仅在于最终的结果，还在于创造、分享和滋养自己及他人的旅程。',
    image: 'https://placehold.co/600x400.png',
    imageHint: 'cooking ingredients',
    category: '生活感悟',
  },
];

export function getPosts(): Post[] {
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find(post => post.slug === slug);
}

export function getCategories() {
  const categories = posts.map(post => post.category);
  const uniqueCategories = [...new Set(categories)];
  return uniqueCategories.map(category => ({
      name: category,
      count: posts.filter(post => post.category === category).length
  })).sort((a, b) => b.count - a.count);
}

export function getPostsByCategory(category: string): Post[] {
  return getPosts().filter(post => post.category === category);
}