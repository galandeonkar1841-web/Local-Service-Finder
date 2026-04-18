import { useState, useMemo } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CategoryFilter from './components/CategoryFilter'
import ServicesGrid from './components/ServicesGrid'
import ServiceDetail from './components/ServiceDetail'
import BookingModal from './components/BookingModal'
import Footer from './components/Footer'
import { PROVIDERS, CATEGORIES, LOCATIONS } from './data/services'
import './App.css'

export default function App() {
  const [location, setLocation] = useState('Andheri West')
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [viewProvider, setViewProvider] = useState(null)
  const [bookProvider, setBookProvider] = useState(null)

  const filtered = useMemo(() => {
    let list = PROVIDERS

    if (activeCategory !== 'all') {
      list = list.filter(p => p.category === activeCategory)
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q)) ||
        p.description.toLowerCase().includes(q)
      )
    }

    return list
  }, [activeCategory, searchQuery])

  const handleSearch = (q) => {
    setSearchQuery(q)
    setActiveCategory('all')
    // Scroll to services section
    setTimeout(() => {
      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 100)
  }

  const handleBook = (provider) => {
    setViewProvider(null)
    setBookProvider(provider)
  }

  return (
    <div className="app">
      <Navbar
        location={location}
        onLocationChange={setLocation}
        locations={LOCATIONS}
      />

      <main>
        <Hero onSearch={handleSearch} />

        <CategoryFilter
          categories={CATEGORIES}
          selected={activeCategory}
          onChange={(cat) => {
            setActiveCategory(cat)
            setSearchQuery('')
          }}
        />

        <ServicesGrid
          providers={filtered}
          onBook={handleBook}
          onView={setViewProvider}
          searchQuery={searchQuery}
        />
      </main>

      <Footer />

      {/* Detail Panel */}
      {viewProvider && (
        <ServiceDetail
          provider={viewProvider}
          onClose={() => setViewProvider(null)}
          onBook={handleBook}
        />
      )}

      {/* Booking Modal */}
      {bookProvider && (
        <BookingModal
          provider={bookProvider}
          onClose={() => setBookProvider(null)}
        />
      )}
    </div>
  )
}
