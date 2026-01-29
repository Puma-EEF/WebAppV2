# Pokémon Infinite Fusion Web App

A comprehensive web application for Pokémon Infinite Fusion with an interactive Pokédex, fusion calculator, and box storage system. Built with React 19, TypeScript 5, and Vite for a fast, modern, type-safe experience.

## ✨ Features

### 📖 Pokédex
Browse 502 Pokémon with advanced filtering and comprehensive details:
- **Multi-Criteria Filtering:** Name search, type combinations, abilities, moves, rarity exclusions
- **Complete Stats:** Base stats, BST, type effectiveness (4×/2×/½×/¼×/0× damage multipliers)
- **Full Learnsets:** Level-up, TM/HM, Move Tutor, and Egg moves organized by method
- **Evolution Chains:** Visual display with evolution conditions
- **Flexible Sorting:** By Dex number or any stat (HP/ATK/DEF/SPA/SPD/SPE/BST)

### 🔬 Fusion Calculator
Calculate fusion stats using official Pokémon Infinite Fusion formulas:
- **Dual Fusion Preview:** View both A→B and B→A combinations simultaneously
- **Stat Calculations:** Physical stats favor body (⌊2/3×body + 1/3×head⌋), special stats favor head
- **Type Inheritance:** Primary from head, secondary from body with smart redundancy checking
- **Merged Systems:** Combined abilities (including hidden) and complete move unions
- **Sprite Sheets:** Efficient 960×4896px sheets with instant rendering (96×96px tiles)

### 📦 Box Storage
Persistent Pokémon collection management:
- **Storage:** Save base Pokémon and fusions with localStorage persistence
- **Customization:** IVs (0-31), natures, abilities, custom movesets (4 moves)
- **Organization:** Multiple boxes with filtering and grid display
- **Direct Integration:** Add Pokémon from Pokédex with one click

### 🎯 Team Builder (Planned)
- Team composition (up to 6 Pokémon)
- Type coverage analysis and weakness identification
- Evolution management
- Export/import team functionality

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation & Running

```bash
# Clone and install
git clone <repository-url>
cd WebAppV2
npm install

# Development server
npm run dev

# Production build
npm run build
npm run preview
```

Open browser to the URL shown (typically `http://localhost:5173`)

## 🛠️ Technology Stack

- **Frontend:** React 19, TypeScript 5.7, Vite 7.3
- **Styling:** CSS3 (Grid, Flexbox, Custom Properties)
- **Storage:** Browser localStorage with JSON serialization
- **Performance:** useMemo hooks, O(1) lookup maps, lazy loading, sprite sheet optimization

## 🔬 Fusion Mechanics

### Stat Formulas
```
Physical (ATK, DEF, SPE): ⌊(2×body + head) / 3⌋
Special  (HP, SPA, SPD):  ⌊(2×head + body) / 3⌋
```

Physical stats favor body (66%), special stats favor head (66%), creating asymmetric A→B vs B→A fusions.

### Type Inheritance
1. **Primary:** From head
2. **Secondary:** Body's Type2 → Body's Type1 → none (if redundant)
3. **Mono-type:** If primary equals secondary

### Abilities & Learnsets
- **Abilities:** Union of all abilities (Ability1, Ability2, HiddenAbility1) from both parents
- **Level-up Moves:** Merged with earliest level for duplicates, sorted by level
- **TM/HM/Tutor/Egg:** Simple union of all moves

## 📊 Game Data

**Sources:** Extracted from Pokémon Infinite Fusion v6+
- **Species:** 502 Pokémon (Gen I-VII) with stats, types, abilities, Pokédex entries
- **Moves:** 800+ with properties (type, category, power, accuracy, PP, descriptions)
- **Abilities:** 200+ with descriptions
- **Learnsets:** Complete for all learning methods (level-up, TM/HM, tutor, egg)
- **Evolutions:** Complete chains with conditions and branching support

## 📝 Development Status

✅ **Completed:** Pokédex filtering, fusion calculator, type effectiveness, evolution display, sprite system  
🚧 **In Progress:** Box storage UI, team builder  
📋 **Planned:** Export/import, advanced analysis, mobile optimization

## 🌐 Browser Support

Chrome/Edge 90+, Firefox 88+, Safari 14+  
Uses: ES2020+, CSS Grid, LocalStorage, CSS Custom Properties

## ⚡ Performance

- Single data load at startup (~2-3 MB, fully client-side)
- Memoized computations prevent recalculation
- Map-based O(1) lookups for moves/abilities
- Sprite sheets: 1 request vs 510 individual images
- Lazy image loading with pixelated rendering

## 📄 License

MIT License - see LICENSE file

## ⚠️ Disclaimer

**Pokémon** and character names are trademarks of Nintendo, Game Freak, and The Pokémon Company.

This is an **unofficial fan-made project** for educational/entertainment purposes. Not affiliated with, endorsed by, or connected to Nintendo, Game Freak, The Pokémon Company, or any official Pokémon entity.

**Pokémon Infinite Fusion** is a fan game by Schrroms and contributors.