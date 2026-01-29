/**
 * Main Application Component
 * 
 * Root component for the Pokemon Infinite Fusion web application.
 * Provides navigation and routing to various app features.
 * 
 * @module App
 * 
 * ## Page Navigation
 * Simple state-based routing using a page discriminator:
 * - **home:** Welcome page with feature cards
 * - **pokedex:** Browse all Pokemon with advanced filtering
 * - **fusion:** Calculate fusion stats and view fusion sprites
 * - **box:** Store and organize Pokemon collection
 * - **team:** Team builder (coming soon)
 * 
 * ## Features Overview
 * - **Pokedex (501 Pokemon):** Complete species browser with stats, moves, evolutions
 * - **Fusion Calculator:** Preview fusions with calculated stats and combined movesets
 * - **Box Storage:** localStorage-backed Pokemon storage system
 * - **Team Builder:** Planned feature for team composition analysis
 * 
 * ## Why Simple Routing?
 * Uses local state instead of React Router for:
 * - Zero dependencies
 * - Simpler state management
 * - No URL concerns for single-page app
 * - Easy conditional rendering logic
 */

import { useState } from 'react'
import './index.css'

import PokedexPage from './pages/Pokedex'
import FusionCalculator from './pages/FusionCalculator'
import BoxPage from './pages/BoxPage'

/** Page discriminator type for navigation state */
type Page = 'home' | 'pokedex' | 'fusion' | 'team' | 'box'

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home')

  return (
    <div className="app">
      <nav className="app-nav">
        <button onClick={() => setCurrentPage('home')}>Home</button>
        <button onClick={() => setCurrentPage('pokedex')}>Pokédex</button>
        <button onClick={() => setCurrentPage('fusion')}>Fusion Calculator</button>
        <button onClick={() => setCurrentPage('box')}>Box Storage</button>
        <button onClick={() => setCurrentPage('team')}>Team Builder</button>
      </nav>

      <main className="app-main">
        {currentPage === 'home' && (
          <div className="home-page">
            <h2>Welcome to Pokémon Infinite Fusion!</h2>
            <p>Explore the world of Pokémon fusion with powerful tools:</p>
            
            <div className="feature-grid">
              <div className="feature-card" onClick={() => setCurrentPage('pokedex')}>
                <h3> Pokédex</h3>
                <p>Browse all 501 Pokémon with detailed stats, moves, and abilities</p>
              </div>
              
              <div className="feature-card" onClick={() => setCurrentPage('fusion')}>
                <h3> Fusion Calculator</h3>
                <p>Combine two Pokémon to see fusion stats, types, and movesets</p>
              </div>
                      
              <div className="feature-card" onClick={() => setCurrentPage('box')}>
                <h3> Box Storage</h3>
                <p>Store and organize your Pokémon collection</p>
              </div>

              <div className="feature-card" onClick={() => setCurrentPage('team')}>
                <h3> Team Builder</h3>
                <p>Create and manage your team</p>
              </div>
            </div>
          </div>
        )}

        {currentPage === 'pokedex' && (
          <PokedexPage />
        )}

        {currentPage === 'fusion' && (
          <FusionCalculator />
        )}

        {currentPage === 'box' && (
          <BoxPage />
        )}

        {currentPage === 'team' && (
          <div className="page-placeholder">
            <h2>Team Builder (Coming Soon)</h2>
            <p>Build your dream team</p>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>This is going to be messy</p>
      </footer>
    </div>
  )
}

export default App
