# Pokémon Infinite Fusion Web App

A comprehensive web application for Pokémon Infinite Fusion, featuring an interactive Pokédex, fusion calculator, team builder, and box storage system. Built with React 19, TypeScript 5, and Vite for a fast, modern, and type-safe development experience.

## Features

### Pokédex
- **Browse 502 Pokémon** from the Infinite Fusion game with complete data
- **Advanced Multi-Criteria Filtering:**
  - Search by name or internal name (partial matching, case-insensitive)
  - Filter by type combinations with dual-type support (ANY/NONE options)
  - Filter by abilities - finds all Pokémon with matching abilities
  - Filter by moves - searches complete learnsets across all learning methods
  - Exclude legendary and sub-legendary Pokémon
- **Comprehensive Pokémon Details:**
  - Complete base stat breakdown (HP, ATK, DEF, SPA, SPD, SPE, BST)
  - Type effectiveness analysis (4×, 2×, 1×, ½×, ¼×, 0× damage)
  - Full learnset organized by method:
    - Level-up moves with level requirements
    - TM/HM compatibility
    - Move Tutor exclusive moves
    - Egg moves (breeding)
  - All abilities with detailed descriptions
  - Complete evolution chains with evolution conditions
  - Pokédex entries
- **Flexible Sorting:**
  - Sort by: Dex number, HP, ATK, DEF, SPA, SPD, SPE, or BST
  - Ascending or descending order
- **Visual Elements:**
  - High-quality Pokémon sprites with pixelated rendering
  - Type icons for quick recognition
  - Interactive evolution chain display

### Fusion Calculator
- **Interactive Fusion System:**
  - Select any two Pokémon to create unique fusions
  - View both combinations side-by-side (A→B and B→A)
  - Real-time stat calculations using official formulas
- **Fusion Statistics:**
  - Physical stats (ATK, DEF, SPE): ⌊2/3 × body + 1/3 × head⌋
  - Special stats (HP, SPA, SPD): ⌊2/3 × head + 1/3 × body⌋
  - Automatic BST calculation
- **Type Inheritance:**
  - Primary type always from head Pokémon
  - Secondary type from body's secondary (or primary if none)
  - Smart redundancy check (mono-type if types match)
- **Ability System:**
  - Union of all abilities from both parents
  - Includes hidden abilities
  - Automatic deduplication
- **Merged Learnsets:**
  - Level-up moves combined (earliest level for shared moves)
  - Complete TM/HM/Tutor/Egg move unions
  - Organized display by learning method
- **Visual Fusion Sprites:**
  - Efficient sprite sheet system (960×4896px sheets)
  - 96×96px tiles for each fusion combination
  - Single HTTP request per head Pokémon (caching optimized)
  - Instant sprite switching without loading delays

### Box Storage (Coming Soon)
- **Pokémon Collection Management:**
  - Store both base Pokémon and fusions
  - Add Pokémon directly from Pokédex
  - Multiple box organization system
- **Full Customization:**
  - Custom nicknames
  - Nature selection (affects stat growth)
  - Individual Values (IVs) for each stat (0-31)
  - Ability selection from available options
  - Custom moveset (up to 4 moves)
- **Persistent Storage:**
  - Browser localStorage for offline access
  - Data persists between sessions
  - Automatic data migration for older formats
- **Quick Access:**
  - Search and filter stored Pokémon
  - Sort by various criteria
  - Visual grid display

### Team Builder (Coming Soon)
- **Competitive Team Building:**
  - Build teams of up to 6 Pokémon from your box
  - Drag-and-drop team organization
  - View complete team composition
- **Evolution Management:**
  - Evolve box Pokémon when conditions are met
  - Visual evolution chain display
  - Evolution method requirements shown
- **Advanced Analysis:**
  - Team stat summaries (average/total)
  - Type coverage analysis
  - Team weaknesses and resistances display
  - Defensive coverage gap identification
- **Comparison Tools:**
  - Side-by-side stat comparison
  - Type effectiveness comparison
  - Ability and moveset comparison
- **Export/Import:**
  - Share teams with others
  - Import team compositions
  - Backup team data

## Getting Started

### Prerequisites
- Node.js 18+ or later
- npm (comes with Node.js) or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd WebAppV2
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open your browser:
   Navigate to the URL shown in the terminal (typically `http://localhost:5173`)

### Building for Production

Build the optimized production bundle:
```bash
npm run build
```

The build output will be in the `dist/` directory.

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## Technology Stack

**Core Technologies:**
- **Frontend Framework:** React 19.0
- **Language:** TypeScript 5.7
- **Build Tool:** Vite 7.3
- **Styling:** CSS3 with CSS custom properties and CSS Grid

**Development Tools:**
- **Package Manager:** npm
- **Type Checking:** TypeScript strict mode
- **Code Quality:** ESLint with React and TypeScript plugins

**Performance Optimizations:**
- Memoized computations with useMemo
- Lazy loading for images
- Efficient sprite sheet system for fusion images
- O(1) lookup maps for moves and abilities
- Optimized filtering with early exit conditions

**Browser Storage:**
- LocalStorage API for persistent box data
- JSON serialization with automatic migration


## Fusion Mechanics

The fusion system implements the official Pokémon Infinite Fusion formulas:

### Stat Calculation Formulas
- **Physical Stats** (ATK, DEF, SPE): ⌊(2 × body + head) / 3⌋
- **Special Stats** (HP, SPA, SPD): ⌊(2 × head + body) / 3⌋

Physical stats favor the body Pokémon (contributing 2/3 of the value), while special stats favor the head Pokémon. This creates asymmetric fusions where A→B differs from B→A.

### Type Inheritance Rules
1. **Primary Type:** Always inherited from the head Pokémon
2. **Secondary Type:** 
   - First choice: Body's secondary type (if it has one)
   - Fallback: Body's primary type
3. **Mono-type Check:** If primary and secondary types are identical, the fusion becomes mono-type (Type2 = null)

### Ability Merging
- Creates a union of all abilities from both Pokémon
- Includes: Ability1, Ability2, and HiddenAbility1 from each parent
- Automatically removes duplicates
- Player can choose from this pool when catching/obtaining the fusion

### Learnset Merging Strategy
- **Level-up Moves:** 
  - Union of both learnsets
  - For shared moves: Uses the earliest level requirement
  - Sorted by level, then alphabetically
- **TM/HM/Tutor/Egg Moves:**
  - Simple union of all moves from both parents
  - No duplicates

## Data Sources

This application uses game data extracted from Pokémon Infinite Fusion v6+:

**Species Data:**
- 502 Pokémon from Generations I-VII
- Complete base stats for all forms
- Type combinations and abilities
- Pokédex entries and categories

**Move Data:**
- 800+ moves with complete battle properties
- Move types, categories (Physical/Special/Status)
- Power, accuracy, PP values
- Effect descriptions

**Ability Data:**
- 200+ abilities with descriptions
- Internal names for data linking

**Learnset Data:**
- Level-up progressions for all Pokémon
- TM/HM compatibility lists
- Move Tutor exclusives
- Egg move breeding chains

**Evolution Data:**
- Complete evolution chains
- Evolution methods and conditions
- Support for branching evolutions
- Form variations

## Development Status

**Completed:**
- Full Pokédex with advanced filtering system
- Complete fusion calculator with stat calculations
- Type effectiveness system
- Evolution chain display
- Sprite rendering system
- Comprehensive learnset viewer

**In Development:**
- Box storage system UI
- Team builder interface
- Nature and IV customization

**Planned:**
- Team export/import functionality
- Advanced team analysis tools
- Mobile responsive design improvements
- Performance optimizations for larger datasets

## Browser Compatibility

This application works best in modern browsers:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

Features used:
- ES2020+ JavaScript features
- CSS Grid and Flexbox
- LocalStorage API
- CSS Custom Properties

## Performance Notes

**Optimization Strategies:**
- Filter engine created once and reused with useMemo
- Move and ability lookups use Map for O(1) access
- Filtered results memoized to prevent unnecessary recalculation
- Image lazy loading with pixelated rendering
- Efficient sprite sheets (1 request vs. 510+ individual images)

**Data Loading:**
- All data files loaded at startup (small size, ~2-3 MB total)
- No external API calls - fully client-side
- Instant filtering and calculations

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Disclaimer

Pokémon and Pokémon character names are trademarks of Nintendo, Game Freak, and The Pokémon Company. 

This is a fan-made project created for educational and entertainment purposes. It is not affiliated with, endorsed by, or connected to Nintendo, Game Freak, The Pokémon Company, or any other official Pokémon entity.

Pokémon Infinite Fusion is a fan-made game created by Schrroms and contributors.