/**
 * Sprite URL Utilities
 * 
 * Centralized sprite path construction for all image assets.
 * Provides consistent URL generation for Pokemon sprites, icons, and type badges.
 * 
 * @module utils/sprites
 * 
 * ## Asset Organization
 * 
 * **Sprite Directories:**
 * - `/sprites/base/` - Individual Pokemon sprites (96×96px)
 * - `/sprites/fusions/` - Fusion sprites (named as headId.bodyId.png)
 * - `/spriteless/` - Sprite sheets for efficient fusion rendering
 * 
 * **Icon Directories:**
 * - `/icons/` - Small Pokemon icons for list views (32×32px)
 * - `/types/typeIcons/` - Large type badges (96×32px)
 * - `/types/typeIconsSmall/` - Small type badges (14×14px)
 * 
 * ## Centralization Benefits
 * - Single point of change for path structure
 * - Type-safe URL generation
 * - Easy to update if asset organization changes
 * - Clear documentation of expected asset locations
 * 
 * ## Usage
 * Import functions individually to avoid unused code:
 * ```tsx
 * import { getBaseSpriteUrl, getTypeIconUrl } from "@/utils/sprites";
 * 
 * <img src={getBaseSpriteUrl(1)} alt="Bulbasaur" />
 * <img src={getTypeIconUrl("grass")} alt="Grass Type" />
 * ```
 */

/**
 * Get the URL for a base Pokemon sprite
 * 
 * @param id - Pokemon's Dex number
 * @returns URL path to sprite image
 * 
 * @example
 * getBaseSpriteUrl(1) // "/sprites/base/1.png"
 */
export function getBaseSpriteUrl(id: number) {
  return `/sprites/base/${id}.png`;
}

/**
 * Get the URL for a fusion Pokemon sprite
 * 
 * @param headId - Head Pokemon's Dex number
 * @param bodyId - Body Pokemon's Dex number  
 * @returns URL path to fusion sprite image
 * 
 * @example
 * getFusionSpriteUrl(1, 4) // "/sprites/fusions/1.4.png"
 */
export function getFusionSpriteUrl(headId: number, bodyId: number) {
  return `/sprites/fusions/${headId}.${bodyId}.png`;
}

/**
 * Get the URL for a base Pokemon icon
 * 
 * @param InternalName - Pokemon's internal name
 * @returns URL path to icon image
 * 
 * @example
 * getBaseIconUrl("bulbasaur") // "/icons/bulbasaur.png"
 */
export function getBaseIconUrl(InternalName: string) {
  return `/icons/${InternalName}.png`;
}

/**
 * get the URL for a type icon
 * 
 * @param type - Pokemon type name
 * @returns URL path to type icon image
 * 
 * @example
 * getTypeIconUrl("Fire") // "/types/typeIcons/FireType.png"
 */
export function getTypeIconUrl(type: string) {
  return `/types/typeIcons/${type}Type.png`;
}

/**
 * get the URL for a small type icon
 * 
 * @param type - Pokemon type name
 * @returns URL path to type icon image
 * 
 * @example
 * getSmallTypeIconUrl("Fire") // "/types/typeIconsSmall/FireIconSmall.png"
 */
export function getSmallTypeIconUrl(type: string) {
  return `/types/typeIconsSmall/${type}IconSmall.png`;
}