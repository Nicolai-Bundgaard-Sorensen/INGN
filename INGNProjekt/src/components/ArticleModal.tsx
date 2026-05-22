import { useEffect } from 'react'
import type { Article } from '../types/news'
import '../styles/modal.scss'

interface Props {
  article: Article
  onClose: () => void
}

const ArticleModal = ({ article, onClose }: Props) => {
  useEffect(() => {
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [])

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        <img
          className="modal-image"
          src={`${article.image.url}?w=1600&q=100&fm=jpg`}
          alt={article.title}
        />

        <div className="modal-body">
          <h1>{article.title}</h1>

          <div className="modal-meta">
            <span className="date">{article.date}</span>
            <span className="author">{article.author}</span>
            <span className="category">{article.category}</span>
          </div>

          <div
            className="modal-text"
            dangerouslySetInnerHTML={{
              __html:
                article.content?.html ||
                '<p>Indholdet kunne ikke hentes for denne artikel.</p>',
            }}
          />
        </div>
      </div>
    </div>
  )
}

export default ArticleModal
