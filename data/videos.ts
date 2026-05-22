const videos = [
  {
    id: '1',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    authorName: 'Author One',
    description: 'Big Buck Bunny demo video',
    likesCount: 120,
    comments: [
      { id: 'c1', author: 'Alice', text: 'Great clip!', createdAt: '2026-05-20' },
      { id: 'c2', author: 'Bob', text: 'Nice colors', createdAt: '2026-05-19' },
    ],
  },
  {
    id: '2',
    videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4',
    authorName: 'Author Two',
    description: 'Friday demo clip',
    likesCount: 89,
    comments: [
      { id: 'c3', author: 'Charlie', text: 'Funny!', createdAt: '2026-05-18' },
    ],
  },
  {
    id: '3',
    videoUrl: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
    authorName: 'Author Three',
    description: 'Sintel trailer excerpt',
    likesCount: 45,
    comments: [],
  },
]

export default videos
