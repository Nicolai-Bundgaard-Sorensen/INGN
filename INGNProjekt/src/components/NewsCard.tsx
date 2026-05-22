import type { Article } from '../types/news'
import '../styles/card.scss'

interface Props {
  article: Article
  onClick: () => void
}

const NewsCard = ({ article, onClick }: Props) => {
  const imageUrl = `${article.image.url}?w=1200&q=100&fm=jpg`

  return (
    <article className="news-card" onClick={onClick}>
      <img src={imageUrl} alt={article.title} />

      <div className="news-content">
        <h2>{article.title}</h2>

        <div className="meta">
          <span>{article.date}</span>
          <span>{article.author}</span>
        </div>

        <p>{article.excerpt}</p>

        <span className="read-more">
          Læs mere
        </span>
      </div>
    </article>
  )
}

export default NewsCard