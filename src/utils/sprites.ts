/**
 * Sprite URL Utilities
 * 
 * Helper functions for constructing sprite image paths.
 * Centralizes sprite path logic for easy maintenance.
 * 
 * @module utils/sprites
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