import SearchBar from '../../components/SearchBar/SearchBar.jsx'
import CategoryLinks from '../../components/CategoryLinks/CategoryLinks.jsx'
import HorizonIllustration from './HorizonIllustration.jsx'
import { ArrowDownIcon } from '../../components/icons/Icons.jsx'
import './Hero.css'

export default function Hero() {
  function handleSearch(query) {
    // Wire this up to the map/search screen once it's built.
    console.log('search submitted:', query)
  }

  return (
    <section className="hero" id="top">
      <div className="hero__content">
        <p className="eyebrow">A field map of Nepal, kept up to date</p>

        <h1 className="hero__heading">Find out what's actually worth the walk.</h1>

        <p className="hero__lead">
          Nepal Heritage Vault maps temples, trails, and valleys with the details that
          matter before you go — the right season, current weather, how far it is, and
          what's actually nearby once you get there.
        </p>

        <SearchBar onSearch={handleSearch} />
        <CategoryLinks />

        <p className="hero__note mono">
          128 places mapped, from Ilam to Humla — checked against notes from local guides.
        </p>
      </div>

      <HorizonIllustration />

      <a className="hero__scroll-cue" href="#map">
        <ArrowDownIcon aria-hidden="true" />
        Scroll to open the map
      </a>
    </section>
  )
}
