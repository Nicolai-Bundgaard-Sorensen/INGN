import { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import NewsCard from '../components/NewsCard'
import ArticleModal from '../components/ArticleModal'
import { getArticles, getArticle } from '../services/hygraph'
import type { Article } from '../types/news'

import '../styles/home.scss'

const categories = [
  'Alle',
  'Indland',
  'Udland',
  'Teknologi',
  'Sport',
  'Politik',
  'Samfund',
]

const Home = () => {
  const [articles, setArticles] = useState<Article[]>([])
  const [activeCategory, setActiveCategory] =
    useState('Alle')
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null)
  const [loading, setLoading] = useState(false)

  const imageUrl = (url: string, width: number) =>
    `${url}?w=${width}&q=100&fm=jpg`

  useEffect(() => {
    const fetchArticles = async () => {
      const data = await getArticles()
      setArticles(data)
    }

    fetchArticles()
  }, [])

  const filteredArticles =
    activeCategory === 'Alle'
      ? articles
      : articles.filter(
          (article) =>
            article.category === activeCategory
        )

  const featured = filteredArticles.find(
    (article) => article.featured
  )

  const rest = featured
    ? filteredArticles.filter((article) => article.id !== featured.id)
    : filteredArticles

  const handleCardClick = async (article: Article) => {
    setLoading(true)
    try {
      const fullArticle = await getArticle(article.slug)
      setSelectedArticle(fullArticle)
    } catch (error) {
      console.error('Failed to fetch article:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCloseModal = () => {
    setSelectedArticle(null)
  }

  return (
    <>
      <Header
        categories={categories}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />

      <main className='container'>
        {featured && (
          <section
            className='featured-news'
            onClick={() => handleCardClick(featured)}
          >
            <img
              src={imageUrl(featured.image.url, 1600)}
              alt={featured.title}
            />

            <div className='featured-content'>
              <h1>{featured.title}</h1>

              <p>{featured.excerpt}</p>
            </div>
          </section>
        )}

        <section className='news-grid'>
          {rest.map((article) => (
            <NewsCard
              key={article.id}
              article={article}
              onClick={() => handleCardClick(article)}
            />
          ))}
        </section>
      </main>

      <Footer />

      {selectedArticle && !loading && (
        <ArticleModal
          article={selectedArticle}
          onClose={handleCloseModal}
        />
      )}
    </>
  )
}

export default Home