/**
 * Team Builder Page Component
 * 
 * Manages the user's active Pokemon team with competitive analysis tools.
 * Provides team building, evolution management, and type coverage analysis.
 * 
 * @module pages/TeamPage
 * 
 * ## Features
 * - **Team Management:**
 *   - Add Pokemon from box to team (max 6)
 *   - Remove Pokemon from team
 *   - Reorder team members
 *   - View team composition overview
 * 
 * - **Evolution System:**
 *   - Evolve box Pokemon when conditions are met
 *   - Visual evolution chain display
 *   - Evolution method requirements shown
 * 
 * - **Analysis Tools:**
 *   - Team stats summary (average/total stats)
 *   - Type coverage analysis
 *   - Team weaknesses display
 *   - Team resistances display
 *   - Defensive coverage gaps
 * 
 * - **Pokemon Comparison:**
 *   - Side-by-side stat comparison
 *   - Type effectiveness comparison
 *   - Ability and moveset comparison
 * 
 * ## Data Flow
 * - Draws from box storage (boxStorage.ts)
 * - Uses evolution map for evolution conditions
 * - Calculates type effectiveness for team coverage
 * 
 * @see boxStorage.ts - Pokemon storage system
 * @see evolutionMap.ts - Evolution chain data
 * @see typeEffective.ts - Type matchup calculations
 */