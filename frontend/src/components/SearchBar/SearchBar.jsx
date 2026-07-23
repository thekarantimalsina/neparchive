import { useState } from 'react'
import { SearchIcon, PinIcon, ArrowRightIcon } from '../icons/Icons.jsx'
import './SearchBar.css'

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    onSearch?.(query)
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit} role="search">
      <SearchIcon className="search-bar__icon" aria-hidden="true" />
      <input
        type="text"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search a place — Pashupatinath, Poon Hill, Bhaktapur…"
        aria-label="Search destinations"
      />
      <span className="search-bar__divider" aria-hidden="true" />
      <span className="search-bar__location">
        <PinIcon aria-hidden="true" />
        Kathmandu Valley
      </span>
      <button type="submit" className="search-bar__submit">
        Search
        <ArrowRightIcon aria-hidden="true" />
      </button>
    </form>
  )
}
