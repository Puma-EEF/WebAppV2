/**
 * Type Weaknesses UI Component
 * 
 * Visual display of Pokemon type effectiveness showing weaknesses, resistances, and immunities.
 * Uses type icons and multiplier-based grouping for clear defensive analysis.
 * 
 * @module lib/pokedex/typeWeaknessesUi
 * 
 * ## Effectiveness Groups
 * - **4×:** Double weakness (takes 4x damage)
 * - **2×:** Weakness (takes 2x damage)
 * - **1×:** Neutral (normal damage)
 * - **½×:** Resistance (takes 0.5x damage)
 * - **¼×:** Double resistance (takes 0.25x damage)
 * - **0×:** Immunity (no damage)
 * 
 * ## Visual Design
 * - Type icons for quick recognition
 * - Organized rows by effectiveness multiplier
 * - Handles mono-type and dual-type Pokemon
 * - Shows "None" for empty categories
 * 
 * @example
 * <TypeWeaknessesUi species={charizard} />
 * // Shows Fire/Flying weaknesses: 4x Rock, 2x Water/Electric
 */
import React from "react";
import { getSpeciesDefenses, PokemonType } from "../types/typeEffective";
import type { Species } from "../types/species";
import { getTypeIconUrl } from "../../utils/sprites";

/**
 * Type icon badge component
 * 
 * Displays a single Pokemon type as a styled icon image.
 * Uses pixelated rendering to preserve pixel art quality.
 * 
 * @param type - Pokemon type to display
 */
interface TypeBadgeProps {
  type: PokemonType;
}

function TypeBadge({ type }: TypeBadgeProps) {
  // Convert from uppercase enum to lowercase for file path
  const typeLower = type.toLowerCase();
  
  return (
    <img
      src={getTypeIconUrl(typeLower)}
      alt={type}
      title={type}
      style={{
        height: 16,
        width: 48,
        imageRendering: "pixelated",
      }}
    />
  );
}

/**
 * Effectiveness multiplier row component
 * 
 * Displays a labeled row of type icons for a specific effectiveness category.
 * Shows "None" when no types match the effectiveness level.
 * 
 * @param label - Display label for the effectiveness multiplier (e.g., "4×", "2×", "½×")
 * @param types - Array of Pokemon types matching this effectiveness level
 */
interface EffectivenessRowProps {
  label: string;
  types: PokemonType[];
}

function EffectivenessRow({ label, types }: EffectivenessRowProps) {
  const isEmpty = types.length === 0;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        padding: "8px 0",
        gap: 12,
        borderBottom: "1px solid #eee",
      }}
    >
      <div
        style={{
          minWidth: 50,
          fontWeight: 700,
          fontSize: 14,
          opacity: 0.8,
        }}
      >
        {label}
      </div>
      <div
        style={{
          flex: 1,
          display: "flex",
          gap: 6,
          flexWrap: "wrap",
          alignItems: "center",
          minHeight: 16,
        }}
      >
        {isEmpty ? (
            <span style={{ opacity: 0.5, fontStyle: "italic" }}>None</span>
        ) : (
        types.map((type) => <TypeBadge key={type} type={type} />)
        )}
      </div>
    </div>
  );
}

/**
 * Main type weaknesses display component
 * 
 * Calculates and displays comprehensive type matchup information for a Pokemon.
 * Automatically handles both mono-type and dual-type Pokemon.
 * 
 * @param species - Pokemon species to analyze
 * 
 * @example
 * <TypeWeaknessesUi species={selectedPokemon} />
 */
export function TypeWeaknessesUi({ 
  species 
}: { 
  species: Species | { types: { type1: string; type2: string | null | "" } } 
}) {
  // Convert to Species-compatible format for getSpeciesDefenses
  const speciesLike: Species = 'Type1' in species 
    ? species 
    : {
        Type1: species.types.type1,
        Type2: species.types.type2 || null,
      } as Species;
  
  const defenses = getSpeciesDefenses({ species: speciesLike });

  return (
    <div
      style={{
        border: "1px solid #eee",
        borderRadius: 12,
        padding: 10,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <EffectivenessRow
          label="×4"
          types={defenses.ultraWeaknesses.map((m) => m.type)}
        />
        <EffectivenessRow
          label="×2"
          types={defenses.weaknesses.map((m) => m.type)}
        />
        <EffectivenessRow
            label="×1"
            types={defenses.neutral.map((m) => m.type)}
        />
        <EffectivenessRow
          label="×½"
          types={defenses.resistances.map((m) => m.type)}
        />
        <EffectivenessRow
          label="×¼"
          types={defenses.ultraResistances.map((m) => m.type)}
        />
        <EffectivenessRow
          label="×0"
          types={defenses.immunities.map((m) => m.type)}
        />
      </div>
    </div>
  );
}