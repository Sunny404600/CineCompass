// Mock movie data — used when TMDB API key is not configured.
// Covers a diverse selection of international films for the travel cinema demo.

const MOCK_IMG = {
  poster1: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
  poster2: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7cbRwzLq.jpg',
  poster3: 'https://image.tmdb.org/t/p/w500/74xTEgt7R36FtAoJUqFLvI9VJ7H.jpg',
  poster4: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
  poster5: 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',
  poster6: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
  poster7: 'https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg',
  poster8: 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9FmBi.jpg',
  poster9: 'https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg',
  poster10: 'https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg',
  poster11: 'https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg',
  poster12: 'https://image.tmdb.org/t/p/w500/NNxYkU70HPurnNCSiCjYAmacwm.jpg',
}

const backdropBase = 'https://image.tmdb.org/t/p/w1280'

export const mockMovies = [
  {
    id: 1, title: 'Dune: Part Two', title_zh: '沙丘2', original_title: 'Dune: Part Two',
    poster_path: MOCK_IMG.poster1,
    backdrop_path: 'https://image.tmdb.org/t/p/w1280/xOMo8BRK7PfcJv9JCgx7In5Nukk.jpg',
    release_date: '2024-03-01', vote_average: 8.3, vote_count: 4120,
    overview: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he must prevent a terrible future only he can foresee.',
    overview_zh: '保罗·厄崔迪与契妮和弗雷曼人联手，向摧毁他家族的阴谋者复仇。面对毕生挚爱与宇宙命运之间的抉择，他必须阻止只有他才能预见的可怕未来。',
    genre_ids: [878, 12], runtime: 166,
    genres: [{ id: 878, name: 'Sci-Fi' }, { id: 12, name: 'Adventure' }],
    genres_zh: [{ id: 878, name: '科幻' }, { id: 12, name: '冒险' }],
  },
  {
    id: 2, title: 'Oppenheimer', title_zh: '奥本海默', original_title: 'Oppenheimer',
    poster_path: MOCK_IMG.poster2,
    backdrop_path: '/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',
    release_date: '2023-07-21', vote_average: 8.1, vote_count: 7800,
    overview: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II.',
    overview_zh: '讲述美国科学家J.罗伯特·奥本海默及其在二战期间研制原子弹中所扮演角色的故事。',
    genre_ids: [18, 36], runtime: 181,
    genres: [{ id: 18, name: 'Drama' }, { id: 36, name: 'History' }],
    genres_zh: [{ id: 18, name: '剧情' }, { id: 36, name: '历史' }],
  },
  {
    id: 3, title: 'The Batman', title_zh: '新蝙蝠侠', original_title: 'The Batman',
    poster_path: MOCK_IMG.poster3,
    backdrop_path: '/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg',
    release_date: '2022-03-04', vote_average: 7.7, vote_count: 6500,
    overview: 'Batman ventures into Gotham City\'s underworld when a sadistic killer leaves behind a trail of cryptic clues. As the evidence begins to lead closer to home, he must establish the true scope of justice.',
    overview_zh: '当一个残忍的杀手留下一系列神秘线索后，蝙蝠侠深入哥谭市的地下世界。随着证据逐渐指向身边，他必须正视正义的真正含义。',
    genre_ids: [28, 80, 18], runtime: 176,
    genres: [{ id: 28, name: 'Action' }, { id: 80, name: 'Crime' }, { id: 18, name: 'Drama' }],
    genres_zh: [{ id: 28, name: '动作' }, { id: 80, name: '犯罪' }, { id: 18, name: '剧情' }],
  },
  {
    id: 4, title: 'Interstellar', title_zh: '星际穿越', original_title: 'Interstellar',
    poster_path: MOCK_IMG.poster4,
    backdrop_path: '/pbrkL804c8yAv3zBZR4QPEafpAR.jpg',
    release_date: '2014-11-07', vote_average: 8.4, vote_count: 14500,
    overview: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival. As they journey through the cosmos, they confront the mysteries of time, love, and the nature of existence.',
    overview_zh: '一支探险队穿越太空中的虫洞，试图确保人类的生存。在穿越宇宙的旅程中，他们面对时间、爱情和存在本质的奥秘。',
    genre_ids: [18, 878, 12], runtime: 169,
    genres: [{ id: 18, name: 'Drama' }, { id: 878, name: 'Sci-Fi' }, { id: 12, name: 'Adventure' }],
    genres_zh: [{ id: 18, name: '剧情' }, { id: 878, name: '科幻' }, { id: 12, name: '冒险' }],
  },
  {
    id: 5, title: 'Spider-Man: Across the Spider-Verse', title_zh: '蜘蛛侠：纵横宇宙', original_title: 'Spider-Man: Across the Spider-Verse',
    poster_path: MOCK_IMG.poster5,
    backdrop_path: '/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg',
    release_date: '2023-06-02', vote_average: 8.4, vote_count: 5200,
    overview: 'After reuniting with Gwen Stacy, Miles Morales is catapulted across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.',
    overview_zh: '与格温·斯黛西重聚后，迈尔斯·莫拉莱斯被弹射穿越多元宇宙，在那里他遇到了一支负责保护其存在的蜘蛛侠团队。',
    genre_ids: [28, 12, 16], runtime: 140,
    genres: [{ id: 28, name: 'Action' }, { id: 12, name: 'Adventure' }, { id: 16, name: 'Animation' }],
    genres_zh: [{ id: 28, name: '动作' }, { id: 12, name: '冒险' }, { id: 16, name: '动画' }],
  },
  {
    id: 6, title: 'Parasite', title_zh: '寄生虫', original_title: '기생충',
    poster_path: MOCK_IMG.poster6,
    backdrop_path: '/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg',
    release_date: '2019-05-30', vote_average: 8.5, vote_count: 12200,
    overview: 'All unemployed, Ki-taek\'s family takes peculiar interest in the wealthy and glamorous Parks for their livelihood until they get entangled in an unexpected incident.',
    overview_zh: '全家失业的金基泽一家对富有光鲜的朴家产生特殊的兴趣，以此谋生，直到卷入一场意外事件。',
    genre_ids: [35, 53, 18], runtime: 132,
    genres: [{ id: 35, name: 'Comedy' }, { id: 53, name: 'Thriller' }, { id: 18, name: 'Drama' }],
    genres_zh: [{ id: 35, name: '喜剧' }, { id: 53, name: '惊悚' }, { id: 18, name: '剧情' }],
  },
  {
    id: 7, title: 'Everything Everywhere All at Once', title_zh: '瞬息全宇宙', original_title: 'Everything Everywhere All at Once',
    poster_path: MOCK_IMG.poster7,
    backdrop_path: '/nGxUxi3PfXDRm7Vg95VBNgNM8yc.jpg',
    release_date: '2022-03-25', vote_average: 7.8, vote_count: 4100,
    overview: 'An aging Chinese immigrant is swept up in an insane adventure, where she alone can save the world by exploring other universes connecting with the lives she could have led.',
    overview_zh: '一位年长的华裔移民被卷入一场疯狂的冒险，只有她能够穿越多元宇宙，连接她本可能过上的人生，从而拯救世界。',
    genre_ids: [28, 878, 12], runtime: 139,
    genres: [{ id: 28, name: 'Action' }, { id: 878, name: 'Sci-Fi' }, { id: 12, name: 'Adventure' }],
    genres_zh: [{ id: 28, name: '动作' }, { id: 878, name: '科幻' }, { id: 12, name: '冒险' }],
  },
  {
    id: 8, title: 'Avatar: The Way of Water', title_zh: '阿凡达：水之道', original_title: 'Avatar: The Way of Water',
    poster_path: MOCK_IMG.poster8,
    backdrop_path: '/s16H6tpK2utvwDtzZ8Qy4qm5Emw.jpg',
    release_date: '2022-12-16', vote_average: 7.6, vote_count: 5800,
    overview: 'Jake Sully lives with his newfound family formed on the planet of Pandora. Once a familiar threat returns to finish what was previously started, Jake must work with Neytiri to protect their home.',
    overview_zh: '杰克·萨利与他在潘多拉星球上新组建的家庭一起生活。当熟悉的威胁回归，试图完成未竟之事时，杰克必须与奈蒂莉携手保护他们的家园。',
    genre_ids: [878, 12, 28], runtime: 192,
    genres: [{ id: 878, name: 'Sci-Fi' }, { id: 12, name: 'Adventure' }, { id: 28, name: 'Action' }],
    genres_zh: [{ id: 878, name: '科幻' }, { id: 12, name: '冒险' }, { id: 28, name: '动作' }],
  },
  {
    id: 9, title: 'John Wick: Chapter 4', title_zh: '疾速追杀4', original_title: 'John Wick: Chapter 4',
    poster_path: MOCK_IMG.poster9,
    backdrop_path: '/7I6VUdPj6tQECNHdviJkUHD2u89.jpg',
    release_date: '2023-03-24', vote_average: 7.7, vote_count: 3900,
    overview: 'John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy with powerful alliances across the globe.',
    overview_zh: '约翰·威克发现了击败高桌会的道路。但在获得自由之前，他必须面对一个拥有强大全球联盟的新敌人。',
    genre_ids: [28, 53, 80], runtime: 169,
    genres: [{ id: 28, name: 'Action' }, { id: 53, name: 'Thriller' }, { id: 80, name: 'Crime' }],
    genres_zh: [{ id: 28, name: '动作' }, { id: 53, name: '惊悚' }, { id: 80, name: '犯罪' }],
  },
  {
    id: 10, title: 'Spirited Away', title_zh: '千与千寻', original_title: '千と千尋の神隠し',
    poster_path: MOCK_IMG.poster10,
    backdrop_path: '/Ab8mkHmkYADjU7wQiOkia9BzGvS.jpg',
    release_date: '2001-07-20', vote_average: 8.5, vote_count: 9800,
    overview: 'A young girl, Chihiro, becomes trapped in a strange new world of spirits. When her parents undergo a mysterious transformation, she must call upon the courage she never knew she had to free her family.',
    overview_zh: '少女千寻误入神灵世界的奇异之地。当她的父母神秘变身时，她必须唤起自己从未知晓的勇气，解救家人。',
    genre_ids: [16, 14, 12], runtime: 125,
    genres: [{ id: 16, name: 'Animation' }, { id: 14, name: 'Fantasy' }, { id: 12, name: 'Adventure' }],
    genres_zh: [{ id: 16, name: '动画' }, { id: 14, name: '奇幻' }, { id: 12, name: '冒险' }],
  },
  {
    id: 11, title: 'La La Land', title_zh: '爱乐之城', original_title: 'La La Land',
    poster_path: MOCK_IMG.poster11,
    backdrop_path: '/fp6X6yhgcxzxCpmM0EVC6V9B4TZ.jpg',
    release_date: '2016-12-09', vote_average: 7.9, vote_count: 8900,
    overview: 'Mia, an aspiring actress, serves lattes to movie stars in between auditions and Sebastian, a jazz musician, scrapes by playing cocktail派对演出维持生计。',
    overview_zh: '怀揣演员梦的米娅在试镜间隙为影星端咖啡，爵士音乐家塞巴斯蒂安靠在小酒吧演出勉强维生。随着事业成功，他们面临的选择开始撕裂这段脆弱的爱情。',
    genre_ids: [18, 10402, 10749], runtime: 128,
    genres: [{ id: 18, name: 'Drama' }, { id: 10402, name: 'Music' }, { id: 10749, name: 'Romance' }],
    genres_zh: [{ id: 18, name: '剧情' }, { id: 10402, name: '音乐' }, { id: 10749, name: '爱情' }],
  },
  {
    id: 12, title: 'Mission: Impossible – Dead Reckoning', original_title: 'Mission: Impossible – Dead Reckoning Part One',
    poster_path: MOCK_IMG.poster12,
    backdrop_path: '/628Dep6AxEtDxjZoGP83TsYxTPb.jpg',
    release_date: '2023-07-12', vote_average: 7.6, vote_count: 3200,
    overview: 'Ethan Hunt and his IMF team must track down a terrifying new weapon that threatens all of humanity before it falls into the wrong hands.',
    genre_ids: [28, 12, 53], runtime: 163,
    genres: [{ id: 28, name: 'Action' }, { id: 12, name: 'Adventure' }, { id: 53, name: 'Thriller' }],
  },
]

export const mockGenres = [
  { id: 28, name: 'Action' },
  { id: 12, name: 'Adventure' },
  { id: 16, name: 'Animation' },
  { id: 35, name: 'Comedy' },
  { id: 80, name: 'Crime' },
  { id: 18, name: 'Drama' },
  { id: 14, name: 'Fantasy' },
  { id: 36, name: 'History' },
  { id: 10402, name: 'Music' },
  { id: 10749, name: 'Romance' },
  { id: 878, name: 'Sci-Fi' },
  { id: 53, name: 'Thriller' },
]

// Detailed mock data for a single movie
export const mockMovieDetails = {
  1: {
    ...mockMovies[0],
    title_zh: '沙丘2',
    overview_zh: '保罗·厄崔迪与契妮和弗雷曼人联手，向摧毁他家族的阴谋者复仇。面对毕生挚爱与宇宙命运之间的抉择，他必须阻止只有他才能预见的可怕未来。',
    runtime: 166, budget: 190000000, revenue: 712000000, status: 'Released',
    tagline: 'Long live the fighters.',
    tagline_zh: '战士永存。',
    homepage: 'https://www.dunemovie.com',
    videos: { results: [{ key: 'Way9Dexdu3Y', site: 'YouTube', type: 'Trailer', name: 'Official Trailer' }] },
    credits: {
      cast: [
        { id: 1, name: 'Timothée Chalamet', character: 'Paul Atreides', profile_path: 'https://image.tmdb.org/t/p/w185/BE2sdjpgsa2rNTFa66f7upkaaZ4.jpg' },
        { id: 2, name: 'Zendaya', character: 'Chani', profile_path: 'https://image.tmdb.org/t/p/w185/3PtoSpilihy1WBcRjVgIRJ4Hp9.jpg' },
        { id: 3, name: 'Rebecca Ferguson', character: 'Lady Jessica', profile_path: 'https://image.tmdb.org/t/p/w185/lJloTOheuQSirSLXNA3JHsrMNfH.jpg' },
        { id: 4, name: 'Javier Bardem', character: 'Stilgar', profile_path: 'https://image.tmdb.org/t/p/w185/jhTYAxhYECQQqcEpzCdQDTL34lh.jpg' },
        { id: 5, name: 'Austin Butler', character: 'Feyd-Rautha', profile_path: 'https://image.tmdb.org/t/p/w185/nraQWZ24SMdOjDp08Gk1EvhDfip.jpg' },
      ],
      crew: [
        { id: 10, name: 'Denis Villeneuve', job: 'Director' },
        { id: 11, name: 'Hans Zimmer', job: 'Music' },
      ],
    },
    images: {
      backdrops: [
        { file_path: '/xOMo8BRK7PfcJv9JCgx7In5Nukk.jpg' },
        { file_path: '/1n4BKvE5h8C0tfqu6RmAc2NTm3v.jpg' },
      ],
    },
  },
  2: {
    ...mockMovies[1],
    runtime: 181, budget: 100000000, revenue: 952000000, status: 'Released',
    tagline: 'The world forever changes.',
    homepage: 'https://www.oppenheimermovie.com',
    videos: { results: [{ key: 'uYPbbksJxIg', site: 'YouTube', type: 'Trailer', name: 'Official Trailer' }] },
    credits: {
      cast: [
        { id: 1, name: 'Cillian Murphy', character: 'J. Robert Oppenheimer', profile_path: 'https://image.tmdb.org/t/p/w185/ih59srF9N3kyi1c-zUKx4u1LxkT.jpg' },
        { id: 2, name: 'Emily Blunt', character: 'Katherine Oppenheimer', profile_path: 'https://image.tmdb.org/t/p/w185/5m6e6wzZBFoY6nVFhX6jUyP6YbL.jpg' },
        { id: 3, name: 'Robert Downey Jr.', character: 'Lewis Strauss', profile_path: 'https://image.tmdb.org/t/p/w185/5qHNJhtEvGsnUV6KfhEG9Y5Z4AN.jpg' },
        { id: 4, name: 'Matt Damon', character: 'Leslie Groves', profile_path: 'https://image.tmdb.org/t/p/w185/7VxhsoFXVeUiKHHzhTYwzqirvJl.jpg' },
      ],
      crew: [{ id: 10, name: 'Christopher Nolan', job: 'Director' }],
    },
    images: { backdrops: [{ file_path: '/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg' }] },
  },
  3: {
    ...mockMovies[2],
    runtime: 176, budget: 200000000, revenue: 770000000, status: 'Released',
    tagline: 'Unmask the truth.',
    homepage: 'https://www.thebatman.com',
    videos: { results: [{ key: 'mqqft2x_Aa4', site: 'YouTube', type: 'Trailer', name: 'Main Trailer' }] },
    credits: {
      cast: [
        { id: 1, name: 'Robert Pattinson', character: 'Bruce Wayne / Batman', profile_path: 'https://image.tmdb.org/t/p/w185/2A41ifNqMmEzmydJK5o0Aj02IcW.jpg' },
        { id: 2, name: 'Zoë Kravitz', character: 'Selina Kyle / Catwoman', profile_path: 'https://image.tmdb.org/t/p/w185/x9bj5VMnEgZJfb0KSMhmqA0gOJV.jpg' },
        { id: 3, name: 'Paul Dano', character: 'The Riddler', profile_path: 'https://image.tmdb.org/t/p/w185/sFhI9YYPNvFybNHwlGYNNkvX7QQ.jpg' },
        { id: 4, name: 'Colin Farrell', character: 'Oswald Cobblepot', profile_path: 'https://image.tmdb.org/t/p/w185/1Aw7Y1GFCQvAqy1uxVrkvh9qJpA.jpg' },
      ],
      crew: [{ id: 10, name: 'Matt Reeves', job: 'Director' }],
    },
    images: { backdrops: [{ file_path: '/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg' }] },
  },
  4: {
    ...mockMovies[3],
    runtime: 169, budget: 165000000, revenue: 773000000, status: 'Released',
    tagline: 'Mankind was born on Earth. It was never meant to die here.',
    homepage: 'https://www.interstellarmovie.com',
    videos: { results: [{ key: 'zSWdZVtXT7E', site: 'YouTube', type: 'Trailer', name: 'Official Trailer' }] },
    credits: {
      cast: [
        { id: 1, name: 'Matthew McConaughey', character: 'Cooper', profile_path: 'https://image.tmdb.org/t/p/w185/v5K4XJZGYAdqySwpZHrwY7f2JyK.jpg' },
        { id: 2, name: 'Anne Hathaway', character: 'Brand', profile_path: 'https://image.tmdb.org/t/p/w185/b3FBtlwTk5N6Sjbcgf5uZQVxbTX.jpg' },
        { id: 3, name: 'Jessica Chastain', character: 'Murph', profile_path: 'https://image.tmdb.org/t/p/w185/nIsJVuVno1w4CTQ5XG7Qy7ortxT.jpg' },
        { id: 4, name: 'Michael Caine', character: 'Professor Brand', profile_path: 'https://image.tmdb.org/t/p/w185/cIuLpNlOjJyhFLq2fOOLBxiao0e.jpg' },
      ],
      crew: [{ id: 10, name: 'Christopher Nolan', job: 'Director' }],
    },
    images: { backdrops: [{ file_path: '/pbrkL804c8yAv3zBZR4QPEafpAR.jpg' }] },
  },
  5: {
    ...mockMovies[4],
    runtime: 140, budget: 100000000, revenue: 690000000, status: 'Released',
    tagline: 'It\'s how you wear the mask that matters.',
    homepage: 'https://www.spidermannovie.com',
    videos: { results: [{ key: 'shW9i6k8cB0', site: 'YouTube', type: 'Trailer', name: 'Official Trailer' }] },
    credits: {
      cast: [
        { id: 1, name: 'Shameik Moore', character: 'Miles Morales (voice)', profile_path: 'https://image.tmdb.org/t/p/w185/kD8kNi8aJYtlQYJLZrd9s8jU6I2.jpg' },
        { id: 2, name: 'Hailee Steinfeld', character: 'Gwen Stacy (voice)', profile_path: 'https://image.tmdb.org/t/p/w185/2vgDQrAq6ISPIrIjFmW2KqRprTM.jpg' },
        { id: 3, name: 'Oscar Isaac', character: 'Miguel O\'Hara (voice)', profile_path: 'https://image.tmdb.org/t/p/w185/dW5U5yrIIPmqqDxyb0ax5O2Oh6n.jpg' },
      ],
      crew: [{ id: 10, name: 'Joaquim Dos Santos', job: 'Director' }],
    },
    images: { backdrops: [{ file_path: '/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg' }] },
  },
  6: {
    ...mockMovies[5],
    runtime: 132, budget: 11400000, revenue: 263000000, status: 'Released',
    tagline: 'Act like you own the place.',
    homepage: 'https://www.parasite-movie.com',
    videos: { results: [{ key: '5xH0HfJHsaY', site: 'YouTube', type: 'Trailer', name: 'Official Trailer' }] },
    credits: {
      cast: [
        { id: 1, name: 'Song Kang-ho', character: 'Kim Ki-taek', profile_path: 'https://image.tmdb.org/t/p/w185/ih59srF9N3kyi1c-zUKx4u1LxkT.jpg' },
        { id: 2, name: 'Lee Sun-kyun', character: 'Park Dong-ik', profile_path: 'https://image.tmdb.org/t/p/w185/lJloTOheuQSirSLXNA3JHsrMNfH.jpg' },
        { id: 3, name: 'Cho Yeo-jeong', character: 'Choi Yeon-gyo', profile_path: 'https://image.tmdb.org/t/p/w185/3PtoSpilihy1WBcRjVgIRJ4Hp9.jpg' },
      ],
      crew: [{ id: 10, name: 'Bong Joon-ho', job: 'Director' }],
    },
    images: { backdrops: [{ file_path: '/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg' }] },
  },
}

export function getMockTrending() {
  return [...mockMovies].sort((a, b) => b.vote_count - a.vote_count).slice(0, 6)
}

export function getMockPopular() {
  return [...mockMovies].sort((a, b) => b.popularity - a.popularity)
}

export function getMockTopRated() {
  return [...mockMovies].sort((a, b) => b.vote_average - a.vote_average)
}

export function getMockUpcoming() {
  return mockMovies.slice(0, 4)
}

export function getMockNowPlaying() {
  return mockMovies.slice(2, 8)
}

export function getMockSearch(query) {
  const q = query.toLowerCase()
  return mockMovies.filter(m =>
    m.title.toLowerCase().includes(q) ||
    m.overview.toLowerCase().includes(q)
  )
}

export function getMockMovieDetail(id) {
  return mockMovieDetails[id] || mockMovies.find(m => m.id === parseInt(id))
}
