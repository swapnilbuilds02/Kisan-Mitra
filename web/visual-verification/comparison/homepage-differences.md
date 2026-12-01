# Homepage Visual Comparison — Kisan Mitra AI

## Reference Image
- **Source:** `Kisan Mitra AI Farming Dashboard-1.png`
- **Location:** `web/visual-verification/comparison/homepage-reference.png`
- **Current Implementation:** `web/visual-verification/comparison/homepage-current.png`

## Reference Analysis (from visual inspection)

### Header
- Logo: Green leaf icon + "Kisan Mitra AI" + tagline "Farm • Learn • Grow"
- Navigation: Home (active green), About, Features, Crops, Resources, Contact
- Right side: Log In (outline button), Get Started (solid green button with arrow)
- Background: White

### Hero Section
- Layout: Two-column desktop
- Left: Headline "Your AI Partner for Smarter & More Profitable Farming" (green "Profitable Farming"), subhead paragraph, 2 CTAs (Get Started Free, Learn More), 4 feature chips (AI Advisory, Weather Updates, Crop Planner, Expert Support)
- Right: Farmer photo with phone in field + AI widgets overlay (Weather, Crop Health, Nutrient Plan, Farm Operations) + central AI badge

### Crop Section
- Heading: "Support for Multiple Crops"
- Crop cards: Grapes, Pomegranate, Sugarcane, Tomato, Onion, Soybean, Cotton, + And Many More

### Benefits Section
- 4 boxes: Higher Productivity, Lower Input Cost, Healthier Crops, Better Profitability

### Footer
- Green gradient footer with stats (Farmers Supported, Multiple Crops, Regions Maharashtra, AI + Expert Guidance)

## Missing Assets (REPORTED)

The following agricultural imagery assets are **NOT available** in the project and could not be sourced from existing files:

1. **Farmer photo** — Reference shows an Indian farmer with turban using smartphone in a field. No such image exists in `web/public/` or `brand/KISAN-MITRA-BRAND/`. The current implementation uses an SVG pattern placeholder instead.

2. **Crop photos** — Reference shows photos for Grapes, Pomegranate, Sugarcane, Tomato, Onion, Soybean, Cotton. No crop photos exist in project assets. Current implementation uses generic plant icons instead.

### Action Required
Owner needs to provide or approve:
- Farmer/agricultural photography for hero section
- Crop-specific photography for crop cards section
- Or approve use of SVG/gradient placeholders as interim solution

## Current Implementation Differences

| Element | Reference | Current Implementation |
|---------|-----------|----------------------|
| Header logo | Leaf icon + text + tagline | Same structure implemented |
| Nav | Home active green | Same |
| CTAs | Get Started Free + Learn More | Same |
| Hero background | Farmer photo | SVG gradient placeholder (no photo asset) |
| Feature chips | 4 chips with icons | Same |
| Crop cards | 7 crops + More with photos | Same layout, generic icons instead of photos |
| Benefits | 4 boxes | Same |
| Footer | Green gradient with stats | Same |

## Files Modified
- `web/app/page.tsx` — Homepage rebuilt to match reference layout
- `web/visual-verification/comparison/` — Reference and current screenshots

## Next Steps
1. Owner review of current homepage implementation
2. Provide missing agricultural imagery assets
3. Proceed to remaining 12 pages only after homepage approval