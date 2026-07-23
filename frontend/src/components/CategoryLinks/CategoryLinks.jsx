import { categories } from '../../data/categories.js'
import './CategoryLinks.css'

export default function CategoryLinks() {
  return (
    <nav className="category-links" aria-label="Browse by category">
      <span className="category-links__label">Browse by</span>
      <ul>
        {categories.map((category, index) => (
          <li key={category.label}>
            <a href={category.href}>{category.label}</a>
            {index < categories.length - 1 && <span aria-hidden="true">·</span>}
          </li>
        ))}
      </ul>
    </nav>
  )
}
