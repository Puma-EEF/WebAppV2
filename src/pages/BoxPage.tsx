/**
 * Box Storage Page Component
 * 
 * Manages the user's stored Pokemon collection with full customization options.
 * Provides box organization, Pokemon storage, and detailed stat customization.
 * 
 * @module pages/BoxPage
 * 
 * ## Features
 * - **Pokemon Management:**
 *   - Add Pokemon from Pokedex
 *   - Store both base Pokemon and fusions
 *   - Remove Pokemon from boxes
 * 
 * - **Customization Options:**
 *   - Custom nicknames
 *   - Nature selection (affects stat growth)
 *   - IV (Individual Value) setting for each stat
 *   - Ability selection from available options
 *   - Custom moveset (up to 4 moves)
 * 
 * - **Box Organization:**
 *   - Multiple storage boxes
 *   - Visual grid display
 *   - Drag-and-drop organization (planned)
 * 
 * ## Persistence
 * All box data is saved to browser localStorage for offline access.
 * Data persists between sessions.
 * 
 * @see boxStorage.ts - Storage layer implementation
 * @see effectiveStats.ts - Stat calculations with IVs and natures
 */