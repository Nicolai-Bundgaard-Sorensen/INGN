export interface Article {
  id: string
  title: string
  slug: string
  excerpt: string
  author: string
  date: string
  category: string
  featured: boolean
  content: {
    html: string
  }
  image: {
    url: string
  }
}

declare module '*.scss'
declare module '*.css'
declare module '*.svg'
declare module '*.png'
declare module '*.jpg'
declare module '*.jpeg'
declare module '*.gif'