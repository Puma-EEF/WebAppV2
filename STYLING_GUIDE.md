# WebApp V2 - Styling Guide

## Standard Design System

This document outlines the standardized styling rules applied across the entire WebApp V2 Pokemon application.

---

## Core Styling Standards

### 🎨 Colors & Borders

| Property | Value | Usage |
|----------|-------|-------|
| **Border Color** | `#ddd` | All cards, inputs, sections, and containers |
| **Border Radius** | `10px` | Cards, sections, containers |
| **Input Border Radius** | `6px` | Form inputs, selects, buttons |
| **Background** | `white` | Cards and sections over colored backgrounds |

### ✏️ Typography

| Property | Value | Usage |
|----------|-------|-------|
| **Font Weight (Bold)** | `800` | Headers, labels, important text |
| **Font Weight (Normal)** | `400` | Body text, default state |
| **Opacity (Secondary)** | `0.75` | Helper text, labels, metadata |
| **Opacity (Description)** | `0.85` | Longer form descriptions |
| **Font Size (Small)** | `12px` | Metadata, helper text |
| **Font Size (Body)** | `14px` | Standard body text |
| **Font Size (Title)** | `20px-24px` | Section headers |

### 📦 Spacing & Layout

| Property | Value | Usage |
|----------|-------|-------|
| **Padding (Container)** | `0 20px` | Main content containers |
| **Padding (Card)** | `10px` | Internal card padding |
| **Gap (Standard)** | `10px` | Between related elements |
| **Gap (Sections)** | `10px` | Between section blocks |
| **Gap (Small)** | `6px` | Between tightly related items |

---

## Component Patterns

### Section Container (Collapsible)

Used for collapsible content areas throughout the app.

```tsx
<details 
  open={defaultOpen} 
  style={{ 
    border: "1px solid #ddd", 
    borderRadius: 10, 
    padding: 10,
    background: "white"
  }}
>
  <summary style={{ 
    cursor: "pointer", 
    fontWeight: 800, 
    listStyle: "none",
    userSelect: "none"
  }}>
    Title Text
  </summary>
  <div style={{ marginTop: 10 }}>
    {children}
  </div>
</details>
```

### Card Component

Used for ability cards, Pokemon cards, and info boxes.

```tsx
<div style={{ 
  border: "1px solid #ddd", 
  borderRadius: 10, 
  padding: 10,
  background: "white"
}}>
  <div style={{ fontWeight: 800 }}>Card Title</div>
  <div style={{ fontSize: 14, opacity: 0.75, marginTop: 4 }}>
    Secondary text
  </div>
</div>
```

### Button (Primary)

```tsx
<button
  type="button"
  style={{
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: 10,
    background: selected ? "#f3f3f3" : "white",
    cursor: "pointer",
    fontWeight: selected ? 800 : 400
  }}
>
  Button Text
</button>
```

### Input Field

```tsx
<input
  style={{
    padding: 10,
    border: "1px solid #ddd",
    borderRadius: 6
  }}
/>
```

### Select Dropdown

```tsx
<select
  style={{
    padding: 10,
    border: "1px solid #ddd",
    borderRadius: 6
  }}
>
  <option>Option</option>
</select>
```

---

## File-by-File Changes

### ✅ BaseInfoBox.tsx
**Date:** January 25, 2026

**Changes:**
- Updated borders from `#eee` to `#ddd`
- Changed border-radius from `12px` to `10px`
- Updated font-weight from `900` to `800`
- Added `padding: "0 20px"` to main container
- Updated opacity values to `0.75` and `0.85` for consistency
- Added `background: "white"` to sections
- Added `userSelect: "none"` to summary elements
- Improved conditional rendering for abilities (only show if exists)
- Cleaned up typography sizing

### ✅ DexPanel.tsx
**Date:** January 25, 2026

**Status:** Already following standards (used as reference)

**Standards:**
- Borders: `#ddd`
- Border-radius: `10px`
- Font-weight: `800`
- Padding: `0 20px` on main container
- Consistent opacity values

### ✅ FusionBox.tsx
**Date:** January 25, 2026

**Changes:**
- Updated Section component borders from `#eee` to `#ddd`
- Changed border-radius from `12px` to `10px`
- Updated font-weight from `900`/`700` to `800`
- Added `padding: "0 20px"` to main container
- Added `paddingBottom: 20` for proper spacing
- Added `background: "white"` to sections
- Added `userSelect: "none"` to summary
- Replaced `<ul>` with styled `<div>` for stats display
- Improved header structure and spacing
- Updated opacity values for consistency

### ✅ KeyValueRow.tsx
**Date:** January 25, 2026

**Changes:**
- Updated border-bottom from `#f0f0f0` to `#ddd`
- Changed font-weight from `900` to `800`
- Maintained opacity at `0.75` for labels

### ✅ EvolutionLine.tsx
**Date:** January 25, 2026

**Changes:**
- Updated all borders from `#eee` to `#ddd`
- Changed border-radius from `12px` to `10px`
- Updated font-weight from `900` to `800` throughout
- Added `background: "white"` to container sections
- Improved missing Pokemon placeholder styling

### ✅ LearnsetViewer.tsx
**Date:** January 25, 2026

**Changes:**
- Updated font-weight from `900` to `800`
- Changed opacity from `0.8` to `0.75`
- Added `fontSize: 14` to unique moves count
- Added `userSelect: "none"` to summary elements
- Improved section consistency

### ✅ PokedexFilterBar.tsx
**Date:** January 25, 2026

**Changes:**
- Updated padding from `10` to `"10px 20px"` for horizontal consistency
- Added `background: "white"` to main container
- Added `border: "1px solid #ddd"` to all inputs and selects
- Added `borderRadius: 6` to form controls
- Created styled buttons with proper states (selected/unselected)
- Added `fontWeight: 800` for selected state
- Added `fontSize: 14` to labels and secondary text
- Added `userSelect: "none"` to checkbox labels
- Improved visual hierarchy and consistency

### ✅ FusionCalculator.tsx
**Date:** January 25, 2026

**Changes:**
- Updated AbilityCard borders from `#eee` to `#ddd`
- Changed border-radius from `12px` to `10px`
- Updated font-weight from `900` to `800`
- Added `background: "white"` to cards
- Updated opacity from `0.9` to `0.85` for descriptions
- Updated Section component with same standards as other files
- Added `userSelect: "none"` to summary elements

---

## Design Principles

### 1. **Consistency First**
All similar components should use identical styling values. No variations in border colors, border radius, or font weights without good reason.

### 2. **Visual Hierarchy**
- Primary text: `fontWeight: 800`
- Secondary text: `opacity: 0.75`
- Descriptions: `opacity: 0.85`

### 3. **Spacing Harmony**
- Use multiples of 4-8px for spacing (4, 6, 8, 10, 12, 14, 20)
- Maintain consistent gaps between related elements
- Add proper padding to container elements

### 4. **User Experience**
- Add `userSelect: "none"` to interactive labels
- Add `cursor: "pointer"` to clickable elements
- Use visual feedback for selected states (background: `#f3f3f3`)
- Ensure proper contrast for readability

### 5. **Accessibility**
- Use semantic HTML elements
- Provide proper ARIA labels where needed
- Ensure sufficient color contrast
- Make interactive elements keyboard accessible

---

## Migration Checklist

When creating or updating components, ensure:

- [ ] Borders use `#ddd`
- [ ] Border-radius is `10px` for cards, `6px` for inputs
- [ ] Font-weight is `800` for bold, `400` for normal
- [ ] Opacity is `0.75` for secondary text, `0.85` for descriptions
- [ ] Proper spacing (padding `0 20px` on containers)
- [ ] `background: "white"` on cards/sections
- [ ] `userSelect: "none"` on interactive labels
- [ ] Consistent gap values (10px standard, 6px tight)
- [ ] Proper visual states for interactive elements

---

## Future Considerations

### Potential Improvements
1. **CSS Variables**: Consider moving to CSS custom properties for easier theming
2. **Styled Components**: Evaluate migration to styled-components or CSS modules
3. **Dark Mode**: Plan color palette for future dark mode support
4. **Design Tokens**: Create a centralized design token system
5. **Component Library**: Extract common patterns into reusable component library

### Accessibility Enhancements
- Add focus indicators for keyboard navigation
- Ensure ARIA labels on all interactive elements
- Test with screen readers
- Improve color contrast ratios

---

## Questions or Suggestions?

If you notice inconsistencies or have suggestions for improving the design system, please update this document and the relevant components.

**Last Updated:** January 25, 2026
