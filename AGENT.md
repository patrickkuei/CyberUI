# CyberUI 2045 - Agent Guide

You are an expert frontend developer building a futuristic, cyberpunk-themed application using the `cyberui-2045` library.

## 1. Setup & Installation

**Install the package:**
```bash
npm install cyberui-2045
```

**Import the styles (CRITICAL):**
Add this to your root entry file (e.g., `main.tsx`, `App.tsx`):
```tsx
import "cyberui-2045/styles.css";
```

**Give your AI assistant the usage guide (optional):**
```bash
npx cyberui-2045 init --claude    # .claude/cyberui.md, imported from CLAUDE.md (@.claude/cyberui.md)
npx cyberui-2045 init --gemini    # .gemini/cyberui.md, imported from GEMINI.md (@./.gemini/cyberui.md)
npx cyberui-2045 init --cursor    # .cursor/rules/cyberui.mdc (always applied)
npx cyberui-2045 init --copilot   # .github/instructions/cyberui.instructions.md (TS/JS/CSS files)
npx cyberui-2045 init --agents    # pasted into AGENTS.md (always inline)
npx cyberui-2045 init --all       # all five; add --inline to paste the guide into CLAUDE.md,
                                  # GEMINI.md, .cursorrules and .github/copilot-instructions.md instead
```
Each tool gets the guide in a file of its own by default, so its instruction file stays short; re-running `init` after an upgrade rewrites only that file. A guide an older version pasted in is migrated: the `CLAUDE.md`/`GEMINI.md` block becomes the import line, and the `.cursorrules`/`.github/copilot-instructions.md` block is taken out (the file is deleted only if nothing else is in it). Add `--dry-run` to preview. Commit the generated guide file — if its folder is gitignored, teammates and CI get a dangling import or no guide. Details: [docs/agent-instruction-files.md](https://github.com/patrickkuei/CyberUI/blob/master/docs/agent-instruction-files.md).

## 2. Vibe Coding Principles (Consumer Edition)

*   **Dark Mode Only**: CyberUI is designed for dark backgrounds, and `styles.css` already paints `html` and `body` with `--color-base` (`#1a1a2e`). To use another dark colour, override `--color-base`, or write an unlayered `body { background-color: ... }` rule in your own CSS. A utility class such as `bg-slate-900` on `<body>` does not override it: the library's rule sits in a later cascade layer.
*   **Use the Library**: Do not build custom UI components if a CyberUI component exists.
*   **Neon Pop**: Use the library's built-in glow effects. Don't override them with flat colors unless necessary.
*   **Responsive**: Use the `ResponsiveValue` prop pattern for mobile-first designs.

## 3. Component Reference

<!-- cyberui-2045:manifest:start -->
| Component | Description |
| :--- | :--- |
| `Button` | Neon-styled button. Variants: `primary`, `secondary`, `danger`, `ghost`. |
| `Input` | Cyberpunk text input with focus glows. |
| `Toggle` | Cyberpunk switch. |
| `Select` | Styled dropdown. |
| `Checkbox` | Neon-styled checkbox with SVG icons. |
| `FormField` | Label/helper/error/success wrapper for any form control. |
| `RadioGroup` | Neon-styled radio group for mutually-exclusive selection. Arrow-key navigation via roving tabindex. |
| `Slider` | Neon-glow track/thumb slider. Single-value or two-thumb range mode, drag or keyboard (arrows, Home/End, Page Up/Down). |
| `Combobox` | Searchable select — text input filters `options` as you type. WAI-ARIA combobox pattern, optional `allowCustomValue` for free-text entry. |
| `DatePicker` | Single-date picker with a text-input trigger and a keyboard-navigable calendar grid popover. `minDate`/`maxDate` bounds, neon-highlighted selected day, glow on today. |
| `Card` | Glassmorphism container with borders. |
| `Modal` | CRT-style modal dialog. `size`: `sm`/`md`/`lg`/`xl`/`2xl` max widths or `fullscreen`, static or per breakpoint (`{ base: 'fullscreen', lg: '2xl' }`). |
| `Divider` | Gradient/solid/dashed content separator. |
| `Accordion` | Collapsible section list. `mode`: `single` (default) or `multiple` open panels. |
| `Drawer` | Slide-in side panel from any edge (`left`/`right`/`top`/`bottom`). Shares Modal's controlled `isOpen`/`onClose` pattern and overlay behavior. |
| `Notification` | Toast notifications. Use `useCyberNotifications` hook. |
| `Badge` | Status indicator. Variants: `primary`, `secondary`, `accent`, `success`, `error`, `warning` (filled), `neutral` (outline). `shape`: `pill`, `rounded` or `square`. `shadow={false}` for a flat badge. `clickable`/`onClick` makes it a focusable `role="button"` (Enter/Space activate). `disabled` turns a clickable badge off. Accepts `<span>` attributes (`aria-label`, `role`, `tabIndex`, `onKeyDown`, ...). |
| `Skeleton` | Loading placeholder. |
| `Tooltip` | Neon-bordered popover on hover/focus/tap (touch: tap toggles, outside tap closes). Placements: `top`, `bottom`, `left`, `right`. `glow={false}` for a quieter panel next to dense content. |
| `CircularProgress` | Dual-ring circular progress indicator. |
| `SegmentedProgress` | Segmented progress: `variant="radial"` (circular arc gauge, default) or `variant="block"` (discrete filled blocks ▮▮▮▯▯). |
| `LinearProgress` | Smooth horizontal progress bar. By default a fixed width chosen by `size` (`className` replaces it); this default is deprecated, so set `fullWidth` to fill the container (from 3.0 it will). `animate={false}` drops the width transition for values driven every frame. |
| `TabNavigation` | Animated tab bar. |
| `Carousel` | Image carousel. Slides with no source (`src: ""`, or a `CarouselStandInData` slide without `src`) show the built-in Image stand-in (`fallbackStyle`). |
| `Steps` | Multi-step progress indicator. |
| `DropdownMenu` | Dropdown/context menu anchored to a trigger element. Arrow-key navigation, `danger` item styling, click-outside/Escape dismissal. |
| `Pagination` | Page control for lists/tables. Controlled `currentPage`/`totalPages`, compact ellipsis collapsing for large page counts, Previous/Next controls. |
| `GradientText` | Text with cyberpunk gradient effects. |
| `SectionTitle` | Title with decorative gradient line. |
| `Timeline` | Vertical event history or process-step display. Each `TimelineItem` takes an optional `time` (omitted: no time shown), a React-node `description` (code, links, notes), and a `status` of `success`/`error`/`warning`/`info` (default, glowing) or `neutral` (unlit, no glow). |
| `Table` | Semantic `columns`/`data` table, generic over your row type (`TableColumn<Row>[]`, typed `render`/`onRowClick`). It doesn't sort or select: sort `data` yourself, set the column's `ariaSort`, and mark rows with `getRowProps` (`data-*`, `aria-current`, `className`). Neon header row, hover-glow rows, optional `variant="striped"` alternating tint. |
| `Image` | Image with cyberpunk frame/effects and click-to-enlarge preview. With no source (`src=""`, or `src` left out via `ImageStandInProps`) it renders a built-in `gradient` or `scanline` stand-in (`fallbackStyle`). |
| `Avatar` | Circular profile image with glitch-style initials fallback and an `online`/`offline`/`away` status dot. |
<!-- cyberui-2045:manifest:end -->

## 4. Usage Patterns (Few-Shot)

### Basic Card with Action
```tsx
import { Card, Button, Badge } from "cyberui-2045";

export const UserProfile = () => (
  <Card variant="default" className="max-w-md">
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-xl text-cyan-400 font-bold">Operative Status</h2>
      <Badge variant="success">ONLINE</Badge>
    </div>
    <p className="text-gray-300 mb-6">System synchronization at 98%.</p>
    <Button variant="primary" onClick={() => console.log("Syncing...")}>
      INITIATE SYNC
    </Button>
  </Card>
);
```

### Responsive Layout
```tsx
import { Button } from "cyberui-2045";

// Resize button based on screen width
<Button
  size={{ base: 'sm', md: 'md', lg: 'lg' }}
  variant="secondary"
>
  Responsive Action
</Button>
```

## 5. Troubleshooting

*   **Missing Styles?** Ensure `import "cyberui-2045/styles.css"` is present.
*   **Text Invisible?** Check if you are on a white background. Switch to dark mode.
