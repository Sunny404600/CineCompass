// Mock community data — discussion posts and comments

export const mockPosts = [
  {
    id: 1,
    author: 'TravelCineFan',
    authorAvatar: '🎬',
    category: 'review',
    title: 'Dune: Part Two in IMAX at Tokyo — Absolutely Mind-Blowing!',
    titleZh: '东京IMAX看《沙丘2》— 绝对震撼！',
    content: 'Just watched Dune Part Two at TOHO Cinemas Roppongi Hills IMAX hall and it was incredible. The sound system was phenomenal and the 25m screen made every scene feel epic. If you\'re traveling in Tokyo, this is a must-do experience. The theater itself is super clean, staff are friendly, and the location inside Roppongi Hills makes it easy to grab dinner before or after the movie.',
    contentZh: '刚在TOHO电影院六本木Hills店IMAX厅看了《沙丘2》，太震撼了。音响系统绝佳，25米的银幕让每个场景都史诗感十足。如果在东京旅行，这绝对是必体验的。影院本身非常干净，工作人员友好，六本木Hills的位置很方便，观影前后都能顺便吃饭。',
    movieId: 1,
    likes: 128,
    views: 1520,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    replies: [
      {
        id: 11,
        author: 'CinemaLover88',
        authorAvatar: '🍿',
        content: 'Completely agree! The IMAX laser projection there is top-tier. Did you try the 4DX version too?',
        contentZh: '完全同意！那边的IMAX激光放映是顶级的。你试过4DX版本吗？',
        likes: 15,
        createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 12,
        author: 'TokyoWanderer',
        authorAvatar: '🗼',
        content: 'How was the ticket price? I heard IMAX in Japan can be pricey.',
        contentZh: '票价怎么样？听说日本IMAX挺贵的。',
        likes: 8,
        createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
      },
    ],
  },
  {
    id: 2,
    author: 'FilmNomad',
    authorAvatar: '🎥',
    category: 'recommendation',
    title: 'Best Cinema Experiences in Seoul for Tourists',
    titleZh: '首尔最适合游客的影院体验',
    content: 'After spending a week in Seoul watching movies at different theaters, here are my top picks:\n\n1. CGV Yongsan I\'Park Mall — The IMAX and ScreenX combo is unreal. ScreenX wraps the image around three walls.\n2. Lotte Cinema World Tower — Ultra-luxurious VIP seats.\n3. Megabox Coex — Great location in Gangnam, easy for tourists.\n\nMost Korean theaters have English subtitles for major releases. Just check the app before booking!',
    contentZh: '在首尔花了一周时间在不同影院看电影，以下是我的推荐：\n\n1. CGV龙山I\'Park Mall店 — IMAX和ScreenX组合太棒了，ScreenX将画面延伸到三面墙。\n2. 乐天世界塔影院 — 超豪华VIP座位。\n3. Megabox Coex — 位于江南，对游客很方便。\n\n韩国大部分影院对主要上映片有英文字幕。订票前在App上确认一下就好！',
    movieId: null,
    likes: 95,
    views: 980,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    replies: [
      {
        id: 21,
        author: 'KMovieFan',
        authorAvatar: '🇰🇷',
        content: 'ScreenX is definitely unique! It\'s a Korean innovation and totally worth trying.',
        contentZh: 'ScreenX确实很特别！这是韩国的创新，绝对值得体验。',
        likes: 22,
        createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
      },
    ],
  },
  {
    id: 3,
    author: 'ParasiteFan',
    authorAvatar: '🎭',
    category: 'discussion',
    title: 'Watching Parasite in Korea hits different',
    titleZh: '在韩国看《寄生虫》感觉完全不同',
    content: 'I first watched Parasite back home and thought it was great, but rewatching it in a Seoul theater with a Korean audience was a completely different experience. The audience reactions, the laughter at the dark humor, the gasps during the twist — it added so much to the film. If you\'re traveling in Korea and Parasite is screening, don\'t miss it!',
    contentZh: '我第一次在家看《寄生虫》觉得很棒，但在首尔影院和韩国观众一起重温是截然不同的体验。观众的反应、对黑色幽默的笑声、反转时的惊叹 — 都让这部电影更加丰富。如果你在韩国旅行时《寄生虫》在上映，千万别错过！',
    movieId: 6,
    likes: 76,
    views: 645,
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    replies: [],
  },
  {
    id: 4,
    author: 'MovieBackpacker',
    authorAvatar: '🎒',
    category: 'question',
    title: 'How to book movie tickets in Japan without Japanese skills?',
    titleZh: '不会日语怎么在日本买电影票？',
    content: 'Heading to Tokyo next month and want to watch a movie. I don\'t speak Japanese — is it easy to book tickets? Any tips for foreign travelers?',
    contentZh: '下个月去东京，想看场电影。我不会日语 — 买票方便吗？有给外国游客的建议吗？',
    movieId: null,
    likes: 34,
    views: 412,
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    replies: [
      {
        id: 41,
        author: 'TokyoLocal',
        authorAvatar: '🗾',
        content: 'Most major theater chains (TOHO, United Cinemas) have English websites and ticket machines with English options. You can also book through Klook or the theater\'s official app. At the counter, showing the movie poster on your phone works too!',
        contentZh: '大部分主要院线（TOHO、联合影院）都有英文网站和英文界面的售票机。也可以通过Klook或官方App预订。在柜台用手机展示电影海报也行！',
        likes: 28,
        createdAt: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 42,
        author: 'WanderlustSam',
        authorAvatar: '✈️',
        content: 'I used the TOHO app in English last year. Very smooth. Some theaters also offer tourist discounts.',
        contentZh: '去年我用过TOHO的英文App，非常顺畅。有些影院还有游客折扣。',
        likes: 12,
        createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
      },
    ],
  },
  {
    id: 5,
    author: 'CinephileJane',
    authorAvatar: '🌟',
    category: 'review',
    title: 'Oppenheimer in 70mm IMAX at Lincoln Square — A Pilgrimage',
    titleZh: '林肯广场70mm IMAX看《奥本海默》— 一次朝圣',
    content: 'I traveled to NYC specifically to watch Oppenheimer in true 70mm IMAX at AMC Lincoln Square, and it was worth every mile. The sheer scale of the image, the detail, the sound — nothing compares. If you\'re a film enthusiast traveling through New York, check what\'s playing in their IMAX hall. It\'s one of the largest IMAX screens in the world.',
    contentZh: '我专程飞到纽约，在AMC林肯广场用真正的70mm IMAX看《奥本海默》，每一公里都值了。画面的尺度、细节、声音 — 无可比拟。如果你是影迷在纽约旅行，查查他们IMAX厅在放什么。那是世界上最大的IMAX银幕之一。',
    movieId: 2,
    likes: 156,
    views: 1840,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    replies: [
      {
        id: 51,
        author: 'IMAXHunter',
        authorAvatar: '🎯',
        content: 'Lincoln Square IMAX is legendary. That screen is 72ft tall!',
        contentZh: '林肯广场IMAX是传奇级的。那块银幕有72英尺高！',
        likes: 31,
        createdAt: new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString(),
      },
    ],
  },
  {
    id: 6,
    author: 'EuroTraveler',
    authorAvatar: '🇪🇺',
    category: 'news',
    title: 'Odeon Leicester Square reopens with new IMAX laser',
    titleZh: 'Odeon莱斯特广场以全新IMAX激光重新开放',
    content: 'The historic Odeon Luxe Leicester Square in London just upgraded their IMAX hall with the new IMAX laser projection system. If you\'re visiting London, this is a great time to experience a film at this iconic venue. The theater has been a London landmark since the 1930s.',
    contentZh: '伦敦历史悠久的Odeon Luxe莱斯特广场影院刚将IMAX厅升级为全新IMAX激光放映系统。如果你要去伦敦，现在正是体验这个标志性影院的好时机。这家影院自1930年代起就是伦敦地标。',
    movieId: null,
    likes: 52,
    views: 380,
    createdAt: new Date(Date.now() - 30 * 60 * 60 * 1000).toISOString(),
    replies: [],
  },
]

export function getMockPosts(sortBy = 'latest') {
  const sorted = [...mockPosts]
  if (sortBy === 'latest') {
    sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  } else if (sortBy === 'hot') {
    sorted.sort((a, b) => b.likes - a.likes)
  } else if (sortBy === 'top') {
    sorted.sort((a, b) => (b.likes + b.views * 0.01) - (a.likes + a.views * 0.01))
  }
  return sorted
}
