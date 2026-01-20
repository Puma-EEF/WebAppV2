/**
 * Pokemon Sprite Component
 * 
 * Displays a single Pokemon's sprite with automatic fallback handling.
 * Uses lazy loading for performance and pixelated rendering for crisp pixel art.
 * 
 * @module components/PokemonSprite
 * 
 * ## Features
 * - Automatic error handling with placeholder fallback
 * - Lazy loading for better performance
 * - Pixelated rendering to preserve pixel art quality
 * - Configurable size and styling
 * 
 * @example
 * <PokemonSprite id={1} name="Bulbasaur" size={64} />
 */
import { useMemo, useState } from "react";
import { getBaseSpriteUrl } from "../utils/sprites";

type Props = {
  /** Pokemon's numeric ID (Dex number) */
  id: number;
  /** Pokemon's name for alt text accessibility */
  name: string;
  /** Sprite size in pixels (default: 48) */
  size?: number;
  /** Additional CSS class names */
  className?: string;
};

export default function PokemonSprite({ id, name, size = 48, className }: Props) {
  const [broken, setBroken] = useState(false);

  const src = useMemo(() => {
    return broken ? "/sprites/placeholder.png" : getBaseSpriteUrl(id);
  }, [broken, id]);

  return (
    <img
      src={src}
      alt={name}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      onError={() => setBroken(true)}
      className={className}
      style={{ imageRendering: "pixelated" }}
    />
  );
}
