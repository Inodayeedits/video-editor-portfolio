// Everything about you lives here. The pages read from this file.

export const site = {
  name: 'Inodaye Mahere',
  role: 'Video editor',
  available: true,
  intro: 'Turning complex ideas into clear, engaging videos. I edit anime explainers, anime shorts, tech tier lists and gaming content, with 5+ years on Adobe Premiere Pro and After Effects.',
  email: 'contact.inodaye@gmail.com',
  socials: [
    { label: 'X (Twitter)', href: 'https://x.com/inodaye_edits' },
    { label: 'Email', href: 'mailto:contact.inodaye@gmail.com' },
  ],
  dm: 'https://x.com/inodaye_edits',
  marquee: ['Anime explainers', 'Anime shorts', 'Tech tier lists', 'Gaming edits', 'Adobe Premiere Pro', 'Adobe After Effects'],
}

export interface Project {
  slug: string
  title: string
  category: string
  views?: string
  year?: string
  length: string
  cover: string
  preview: string
  tint: string
  summary: string
  role: string[]
  deliverables: string[]
  link?: string
  body: string[]
}

export const projects: Project[] = [
  {
    slug: 'anime-simplified',
    title: 'Anime Simplified',
    category: 'Anime explanation',
    views: '500k views',
    year: '2025',
    length: '24:18',
    cover: '/images/anime-simplified.jpg',
    preview: '/video/anime-simplified.mp4',
    tint: '#f4d8c4',
    summary: 'A long-form anime explainer that breaks a complex story down into clear, easy-to-follow beats.',
    role: ['Premiere Pro', 'After Effects'],
    deliverables: ['Story edit', 'Motion graphics', 'Text callouts', 'Sound polish'],
    link: 'https://www.youtube.com/watch?v=x40EWfBD66I',
    body: [
      'Anime Simplified takes a dense story and makes it land in a few minutes. The edit keeps the pace quick, the narration clear and the visuals on screen exactly where the viewer needs them.',
      'I cut the video in Premiere Pro, then built the motion graphics, text callouts and transitions in After Effects. The goal is simple: explain the idea first and keep the viewer watching.',
      'The video has passed 500k views.',
    ],
  },
  {
    slug: 'bytes-exchanged-750k',
    title: 'Bytes Exchanged',
    category: 'Tech tier lists',
    views: '750k views',
    year: '2025',
    length: '17:21',
    cover: '/images/gaming-750.jpg',
    preview: '/video/gaming-750.mp4',
    tint: '#dcd6ee',
    summary: 'A tech tier list video that ranks every PC build, with clean pacing and a humorous tone from the first second.',
    role: ['Premiere Pro', 'After Effects'],
    deliverables: ['Main edit', 'Motion graphics', 'Sound hits', 'Hook and pacing'],
    link: 'https://www.youtube.com/watch?v=SJL4MWgr2Tc',
    body: [
      'Bytes Exchanged explains PC builds tier by tier. This edit was cut for short attention spans: sharp cuts, punchy timing and jokes that land on the beat.',
      'Premiere Pro handled the cut and the rhythm. After Effects added the motion graphics, zooms, sound-synced hits and small visual gags that give the channel its style.',
      'A viewer called the edit “clean, sleek and also humorous”. The video has passed 750k views.',
    ],
  },
  {
    slug: 'anime-in-minutes',
    title: 'Anime in Minutes',
    category: 'Anime explanation',
    views: '680k views',
    year: '2024',
    length: '42:40',
    cover: '/images/anime-action.jpg',
    preview: '/video/anime-action.mp4',
    tint: '#d9e5f4',
    summary: 'A fast, high-energy anime breakdown that packs a full story into a few minutes.',
    role: ['Premiere Pro', 'After Effects'],
    deliverables: ['Fast-cut edit', 'Kinetic text', 'Impact frames', 'Transitions'],
    link: 'https://www.youtube.com/watch?v=i0-kr2FGLUM',
    body: [
      'Anime in Minutes has to cover a lot of story in very little time. The edit moves fast, but every cut has a reason and every beat stays easy to follow.',
      'I used Premiere Pro for the main cut and After Effects for kinetic text, impact frames and transitions that match the energy of the action.',
      'The video has passed 680k views.',
    ],
  },
  {
    slug: 'one-punch-man-short',
    title: 'One Punch Man Short',
    category: 'Anime shorts',
    length: '0:37',
    cover: '/images/one-punch-man-short.jpg',
    preview: '/video/one-punch-man-short.mp4',
    tint: '#f6d9cf',
    summary: 'A vertical anime short that turns one scene into a fast, funny clip with punchy captions.',
    role: ['Premiere Pro', 'After Effects'],
    deliverables: ['Vertical edit', 'Word captions', 'Sound sync', 'Pacing'],
    link: 'https://drive.google.com/file/d/1iTOSyRnBQHzbz6Sc09qoZ_3fy_bfjGgO/view',
    body: [
      'This One Punch Man short takes a single anime scene and cuts it for Shorts, Reels and TikTok. Each caption lands with the action, so the joke reads even with the sound off.',
      'I cut it in Premiere Pro and timed the captions and hits in After Effects. The 9:16 frame keeps Saitama in the centre from the first second to the last.',
    ],
  },
  {
    slug: 'bisky-short',
    title: 'Bisky Short',
    category: 'Anime shorts',
    length: '0:40',
    cover: '/images/bisky-short.jpg',
    preview: '/video/bisky-short.mp4',
    tint: '#f1e3cf',
    summary: 'A vertical anime short where word-by-word captions build the joke line by line.',
    role: ['Premiere Pro', 'After Effects'],
    deliverables: ['Vertical edit', 'Word captions', 'Pacing', 'Sound sync'],
    link: 'https://drive.google.com/file/d/1Eg7NrMhj3PhuZySTZg3H3JI3JMpAckeR/view',
    body: [
      'Bisky Short is a quick anime clip cut for vertical feeds. The captions arrive one word at a time and lead the viewer to the punchline.',
      'Premiere Pro handled the cut, and After Effects handled the caption animation and the small accents that keep the clip moving.',
    ],
  },
  {
    slug: 'bytes-exchanged-148k',
    title: 'Bytes Exchanged',
    category: 'Tech tier lists',
    views: '148k views',
    year: '2024',
    length: '24:54',
    cover: '/images/gaming-148.jpg',
    preview: '/video/gaming-148.mp4',
    tint: '#e3e0ea',
    summary: 'A tech tier list video on laptops with a sharp hook, tight pacing and a playful finish.',
    role: ['Premiere Pro', 'After Effects'],
    deliverables: ['Short edit', 'Hook', 'Motion graphics', 'Sound design'],
    link: 'https://www.youtube.com/watch?v=TyXL1nLn5J4',
    body: [
      'This Bytes Exchanged video ranks laptops tier by tier. The hook arrives in the first second, and the cut never lets the pace drop.',
      'Premiere Pro shaped the rhythm of the cut. After Effects added the animated text, light effects and sound-synced accents.',
      'The video has passed 148k views.',
    ],
  },
  {
    slug: 'human-fall-flat',
    title: 'Human Fall Flat',
    category: 'Gaming',
    length: '0:18',
    cover: '/images/human-fall-flat.jpg',
    preview: '/video/human-fall-flat.mp4',
    tint: '#e6dcf0',
    summary: 'A short gaming edit that mixes streamer reactions with 3D game capture and quick comedy cuts.',
    role: ['Premiere Pro', 'After Effects'],
    deliverables: ['Short edit', 'Facecam cutaways', 'Overlay design', 'Sound sync'],
    link: 'https://drive.google.com/file/d/1gcpeqMzZByiuN_923bEkr2vdD-gFyx2a/view',
    body: [
      'This Human Fall Flat edit builds a small story out of co-op chaos. Game capture and streamer reactions are cut together so every fall gets a reaction.',
      'The facecam sits in a custom frame with matching overlays. The clip closes on the channel avatar, which makes it easy to reuse as an intro or a Short.',
    ],
  },
  {
    slug: 'valo-highlight',
    title: 'Panther 1',
    category: 'Gaming',
    length: '3:47',
    cover: '/images/valo-highlight.jpg',
    preview: '/video/valo-highlight.mp4',
    tint: '#e3e0ea',
    summary: 'A Valorant highlight edit that keeps a long match list moving with player cams, captions and sharp cuts.',
    role: ['Premiere Pro', 'After Effects'],
    deliverables: ['Highlight edit', 'POV captions', 'Player cams', 'Sound design'],
    link: 'https://drive.google.com/file/d/1xgkKqbhwEP6_9xDihHY96kZwTQH1q8UK/view',
    body: [
      'Panther 1 turns a pile of raw Valorant clips into one reel. Player cams and short captions tell the viewer whose view they are watching before each play starts.',
      'I cut the plays in Premiere Pro and built the labels, transitions and sound hits in After Effects so the reel never slows down.',
    ],
  },
  {
    slug: 'raven-claw',
    title: 'Raven Claw',
    category: 'Gaming',
    length: '8:19',
    cover: '/images/raven-claw.jpg',
    preview: '/video/raven-claw.mp4',
    tint: '#d9e5f4',
    summary: 'A long-form Valorant gameplay edit with streamer reactions, chat moments and clean pacing.',
    role: ['Premiere Pro', 'After Effects'],
    deliverables: ['Long-form edit', 'Streamer cam', 'Chat highlights', 'Motion graphics'],
    link: 'https://drive.google.com/file/d/1X8D2K8ONURNB98V8BhDolwjOYMf139BG/view',
    body: [
      'Raven Claw is a long gameplay video, so the edit needs to keep the energy high for over eight minutes. Good rounds, funny reactions and chat moments break up the play.',
      'Premiere Pro handled the main cut and After Effects added the captions, overlays and sound-synced accents.',
    ],
  },
  {
    slug: 'panther-short',
    title: 'Panther 2',
    category: 'Gaming shorts',
    length: '0:47',
    cover: '/images/panther-short.jpg',
    preview: '/video/panther-short.mp4',
    tint: '#e0e7ee',
    summary: 'A vertical Valorant short that turns one clean play into a quick, readable clip.',
    role: ['Premiere Pro', 'After Effects'],
    deliverables: ['Vertical edit', 'Gameplay crop', 'Pacing', 'Sound sync'],
    link: 'https://drive.google.com/file/d/1hfn9JHiOJPgooCvqiqHww_9TNJlh2Agl/view',
    body: [
      'Panther 2 cuts a Valorant play into a vertical clip for Shorts, Reels and TikTok. The action stays in frame and the pace stays high from start to finish.',
      'I cut and framed the clip in Premiere Pro, then polished the timing in After Effects.',
    ],
  },
  {
    slug: 'panther-short-5',
    title: 'Panther 3',
    category: 'Gaming shorts',
    length: '1:01',
    cover: '/images/panther-short-5.jpg',
    preview: '/video/panther-short-5.mp4',
    tint: '#f4d8c4',
    summary: 'A vertical Valorant short with facecam, captions and a fast joke-led hook.',
    role: ['Premiere Pro', 'After Effects'],
    deliverables: ['Vertical edit', 'Facecam', 'Captions', 'Pacing'],
    link: 'https://drive.google.com/file/d/1JpPeI04__35aMeaTbznditu9AcuD-RlO/view',
    body: [
      'Panther 3 puts the player facecam on top of the gameplay and lets the captions carry the joke. Every caption lands on the beat of the play.',
      'The clip was cut in Premiere Pro, with captions, layout and timing finished in After Effects.',
    ],
  },
  {
    slug: 'valorant-short-1',
    title: 'Panther 4',
    category: 'Gaming shorts',
    length: '1:03',
    cover: '/images/valorant-short.jpg',
    preview: '/video/valorant-short.mp4',
    tint: '#dcd6ee',
    summary: 'A short Valorant edit with meme-style captions and a playful, fast-paced finish.',
    role: ['Premiere Pro', 'After Effects'],
    deliverables: ['Short edit', 'Meme captions', 'Sound hits', 'Pacing'],
    link: 'https://drive.google.com/file/d/1ZKetmgENaKvWiUSLrYXq-Sl_xROGsZCo/view',
    body: [
      'Panther 4 turns a round into a meme-style edit. Captions, reaction beats and quick cuts build to a playful finish.',
      'Premiere Pro handled the cut, and After Effects added the captions, zooms and sound-synced hits.',
    ],
  },
]

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)

export const watchLabel = (p: Project) => {
  if (!p.link) return 'Open project'
  return p.link.includes('youtube') ? 'Watch on YouTube' : 'Watch on Google Drive'
}

export const categoryOrder = ['Anime explanation', 'Anime shorts', 'Tech tier lists', 'Gaming', 'Gaming shorts']

export const projectGroups = categoryOrder.map((category) => ({
  category,
  items: projects.filter((p) => p.category === category),
}))

export const services = [
  {
    title: 'Anime explanation videos',
    body: 'Turning a long anime story into a clear, engaging explainer. Strong hook, tight pacing and visuals that support the narration at every step.',
  },
  {
    title: 'Gaming edits',
    body: 'Clean, fast edits for gameplay, highlights and montages. Sharp cuts, sound-synced hits and humour that lands on the beat.',
  },
  {
    title: 'Short-form video',
    body: 'Vertical edits for YouTube Shorts, Reels and TikTok. Built to catch attention fast and keep it to the last frame.',
  },
  {
    title: 'Motion graphics',
    body: 'Titles, text callouts, transitions and animated graphics in Adobe After Effects. Made to fit the style of your channel.',
  },
]

export const testimonials = [
  {
    quote: 'Clean, sleek and also humorous.',
    name: 'Bytes Exchanged',
    role: 'Tech channel',
  },
]

export const experience = [
  { period: '2021 to now', title: 'Professional video editor', detail: 'Anime explainers, anime shorts, tech tier lists and gaming edits for YouTube creators' },
  { period: 'Daily tools', title: 'Adobe After Effects and Premiere Pro', detail: 'Cutting, motion graphics, text animation, sound and colour' },
]