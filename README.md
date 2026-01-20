# Pokémon Infinite Fusion Web App

A comprehensive web application for Pokémon Infinite Fusion, featuring an interactive Pokédex, fusion calculator, team builder, and box storage system. Built with React, TypeScript, and Vite for a fast, type-safe development experience.

## 🎯 Features

### 📖 Pokédex
- Browse all 501+ Pokémon from the Infinite Fusion game
- Advanced filtering system:
  - Search by name or Pokédex number
  - Filter by type combinations (dual-type support)
  - Filter by abilities and moves
  - Exclude legendary/sub-legendary Pokémon
- Detailed Pokémon information:
  - Base stats and type matchups
  - Complete learnset (level-up, TM/HM, tutor, egg moves)
  - Ability descriptions
  - Evolution chains and conditions
- Sortable results (by Dex #, HP, ATK, DEF, SPA, SPD, SPE, or Total)
- Interactive sprite display

### 🧬 Fusion Calculator *(Coming Soon)*
- Combine any two Pokémon to create unique fusions
- Calculate fusion stats using official formulas:
  - Physical stats (ATK, DEF, SPE): ⌊2/3 × body + 1/3 × head⌋
  - Special stats (HP, SPA, SPD): ⌊2/3 × head + 1/3 × body⌋
- Intelligent type inheritance system
- Merged ability pools and learnsets
- Visual sprite preview

### 📦 Box Storage *(Coming Soon)*
- Store and organize your Pokémon collection
- Multiple box management
- Quick search and filtering

### 👥 Team Builder *(Coming Soon)*
- Build and manage competitive teams
- Team type coverage analysis
- Export/import functionality

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd WebAppV2
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to the URL shown in the terminal (typically `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` directory.

### Preview Production Build

```bash
npm run serve
```

## 📁 Project Structure

```
WebAppV2/
├── src/
│   ├── App.tsx                 # Main application component with routing
│   ├── main.tsx               # Application entry point
│   ├── index.css              # Global styles
│   │
│   ├── components/            # Reusable UI components
│   │   ├── KeyValueRow.tsx    # Key-value display component
│   │   ├── PokemonSprite.tsx  # Pokémon sprite renderer
│   │   ├── SpriteTile.tsx     # Grid tile for sprite display
│   │   └── moves/
│   │       ├── LearnsetViewer.tsx      # Move learnset display
│   │       ├── MoveRowHover.tsx        # Interactive move rows
│   │       ├── MoveSections.tsx        # Categorized move lists
│   │       └── UiComp/
│   │           ├── BaseInfoBox.tsx      # Pokémon info panel
│   │           ├── DexPanel.tsx         # Pokédex results grid
│   │           └── PokedexFilterBar.tsx # Filter controls
│   │
│   ├── data/                  # Static game data (JSON)
│   │   ├── abilities.json     # All ability definitions
│   │   ├── moves.json         # All move definitions
│   │   ├── species.json       # Pokémon species data
│   │   ├── learnsets.json     # Complete learnset data
│   │   ├── evolutions_if.json # Evolution chains
│   │   ├── machines_if.json   # TM/HM mappings
│   │   └── move_pools_if.json # Move pool data
│   │
│   ├── lib/                   # Core business logic
│   │   ├── fusion.ts          # Fusion calculation engine
│   │   ├── evolutionMap.ts    # Evolution processing
│   │   ├── learnsetIndex.ts   # Learnset utilities
│   │   ├── effectiveStats.ts  # Stat calculations
│   │   ├── legendary.ts       # Legendary categorization
│   │   ├── boxStorage.ts      # Box storage logic
│   │   ├── pokedex/
│   │   │   ├── filterEngine.ts    # Advanced filtering system
│   │   │   ├── lookups.ts         # Fast lookup utilities
│   │   │   └── pokedexUtils.ts    # Helper functions
│   │   └── types/             # TypeScript type definitions
│   │       ├── species.ts
│   │       ├── moves.ts
│   │       ├── ability.ts
│   │       ├── learnset.ts
│   │       ├── box.ts
│   │       └── pokedexFilters.ts
│   │
│   ├── pages/                 # Top-level page components
│   │   ├── Pokedex.tsx        # Pokédex page (implemented)
│   │   ├── FusionCalculator.tsx
│   │   ├── TeamPage.tsx
│   │   └── BoxPage.tsx
│   │
│   └── utils/                 # Utility functions
│       └── sprites.ts         # Sprite path resolution
│
├── public/                    # Static assets
│   ├── icons/                 # UI icons
│   ├── spriteless/           # Placeholder sprites
│   └── types/                # Type icons
│
├── index.html                # HTML entry point
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── tsconfig.node.json        # TypeScript config for Node
└── vite.config.ts            # Vite bundler configuration
```

## 🔧 Technology Stack

- **Frontend Framework:** React 18.3
- **Language:** TypeScript 4.0+
- **Build Tool:** Vite 7.3
- **Styling:** CSS3 with custom properties
- **Type Safety:** Strict TypeScript with comprehensive type definitions

## 🧮 Fusion Mechanics

The fusion system implements the official Pokémon Infinite Fusion formulas:

### Stat Calculation
- **Physical Stats** (ATK, DEF, SPE): ⌊(2 × body + head) / 3⌋
- **Special Stats** (HP, SPA, SPD): ⌊(2 × head + body) / 3⌋

### Type Inheritance
- **Primary Type:** Always from the head Pokémon
- **Secondary Type:** Preferably body's secondary type, otherwise body's primary
- If both types are identical, the fusion becomes mono-type

### Abilities
- Union of all abilities from both Pokémon (including hidden abilities)
- No duplicates

### Learnset Merging
- **Level-up moves:** Union with earliest level retained for shared moves
- **TM/HM/Tutor/Egg:** Union of all moves from both parents

## 🎨 Data Sources

This application uses game data extracted from Pokémon Infinite Fusion, including:
- 501+ Pokémon species with complete stats
- 800+ moves with power, accuracy, type, and effects
- 200+ abilities with descriptions
- Complete learnset data for all Pokémon
- Evolution chains and conditions

## 🐛 Development Notes

This is an active work-in-progress. Current status:
- ✅ Pokédex with advanced filtering
- 🚧 Fusion Calculator (in development)
- 🚧 Box Storage (planned)
- 🚧 Team Builder (planned)

## 📝 License

This project is licensed under the MIT License.

---

*Pokémon and Pokémon character names are trademarks of Nintendo. This is a fan-made project and is not affiliated with or endorsed by Nintendo, Game Freak, or The Pokémon Company.*