import { useNavigate } from 'react-router-dom'
import '../styles/header.scss'

interface Props {
  categories: string[]
  activeCategory: string
  setActiveCategory: (category: string) => void
}

const Header = ({
  categories,
  activeCategory,
  setActiveCategory,
}: Props) => {
  const navigate = useNavigate()

  const handleLoginClick = () => {
    navigate('/login')
  }

  return (
    <header className="header">
      <div className="logo">INGN</div>

      <nav>
        {categories.map((category) => (
          <button
            key={category}
            className={activeCategory === category ? 'active' : ''}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </nav>

      <div className="icons">
        <button
          className="icon-button account-icon"
          onClick={handleLoginClick}
          title="Log ind"
          aria-label="Log ind"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 12c2.761 0 5-2.239 5-5s-2.239-5-5-5-5 2.239-5 5 2.239 5 5 5zm0 2c-3.866 0-7 2.239-7 5v2h14v-2c0-2.761-3.134-5-7-5z" />
          </svg>
        </button>
        <button className="icon-button" type="button" title="Menu">
          ☰
        </button>
      </div>
    </header>
  )
}

export default Header