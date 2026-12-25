// Consumer-facing AI usage guide for cyberui-2045.
// Written by `init` to each tool's own file (.claude/cyberui.md,
// .gemini/cyberui.md, .cursor/rules/cyberui.mdc,
// .github/instructions/cyberui.instructions.md), or pasted between markers
// into CLAUDE.md / GEMINI.md / .cursorrules / .github/copilot-instructions.md
// (--inline) and AGENTS.md (always).

// `version` is required: init passes the installed package.json version. There
// is deliberately no default — a stale hard-coded one would put a wrong version
// heading in the user's file.
export function getUsageContent(version) {
  if (typeof version !== 'string' || version === '') {
    throw new Error('getUsageContent(version): the cyberui-2045 version is required');
  }
  return `## CyberUI (cyberui-2045 v${version})

Cyberpunk-themed React UI library. Docs & live examples: https://patrickkuei.github.io/CyberUI/storybook/

### Setup

\`\`\`bash
npm install cyberui-2045
\`\`\`

\`\`\`tsx
// ⚠️ REQUIRED: import styles once in your app entry (e.g. main.tsx / index.tsx)
// Without this ALL components lose colors, backgrounds, and animations.
import 'cyberui-2045/styles.css';

// Import components — always from the root, never from subpaths
import { Button, Card, Modal } from 'cyberui-2045';
\`\`\`

⚠️ Do NOT import from \`cyberui-2045/components/Button\` or similar subpaths — root only.
⚠️ If styles look broken or text is invisible, \`cyberui-2045/styles.css\` is missing from the app entry.

### Component Reference

Paths below are relative to \`node_modules/cyberui-2045/\`.

<!-- cyberui-2045:manifest:start -->
| Component | Category | Types |
|-----------|----------|-------|
| Button | Forms | \`dist/components/Button.d.ts\` |
| Input | Forms | \`dist/components/Input.d.ts\` |
| Toggle | Forms | \`dist/components/Toggle.d.ts\` |
| Select | Forms | \`dist/components/Select.d.ts\` |
| Checkbox | Forms | \`dist/components/Checkbox.d.ts\` |
| FormField | Forms | \`dist/components/FormField.d.ts\` |
| RadioGroup | Forms | \`dist/components/RadioGroup.d.ts\` |
| Slider | Forms | \`dist/components/Slider.d.ts\` |
| Combobox | Forms | \`dist/components/Combobox.d.ts\` |
| DatePicker | Forms | \`dist/components/DatePicker.d.ts\` |
| Card | Layout | \`dist/components/Card.d.ts\` |
| Modal | Layout | \`dist/components/Modal.d.ts\` |
| Divider | Layout | \`dist/components/Divider.d.ts\` |
| Accordion | Layout | \`dist/components/Accordion.d.ts\` |
| Drawer | Layout | \`dist/components/Drawer.d.ts\` |
| Notification | Feedback | \`dist/components/Notification.d.ts\` |
| Badge | Feedback | \`dist/components/Badge.d.ts\` |
| Skeleton | Feedback | \`dist/components/Skeleton.d.ts\` |
| Tooltip | Feedback | \`dist/components/Tooltip.d.ts\` |
| CircularProgress | Progress | \`dist/components/CircularProgress.d.ts\` |
| SegmentedProgress | Progress | \`dist/components/SegmentedProgress.d.ts\` |
| LinearProgress | Progress | \`dist/components/LinearProgress.d.ts\` |
| TabNavigation | Navigation | \`dist/components/TabNavigation.d.ts\` |
| Carousel | Navigation | \`dist/components/Carousel.d.ts\` |
| Steps | Navigation | \`dist/components/Steps.d.ts\` |
| DropdownMenu | Navigation | \`dist/components/DropdownMenu.d.ts\` |
| Pagination | Navigation | \`dist/components/Pagination.d.ts\` |
| GradientText | Typography | \`dist/components/GradientText.d.ts\` |
| SectionTitle | Typography | \`dist/components/SectionTitle.d.ts\` |
| Timeline | Display | \`dist/components/Timeline.d.ts\` |
| Table | Display | \`dist/components/Table.d.ts\` |
| Image | Media | \`dist/components/Image.d.ts\` |
| Avatar | Media | \`dist/components/Avatar.d.ts\` |
<!-- cyberui-2045:manifest:end -->

### Critical API notes

Every prop carries full JSDoc (types, \`@default\`, gotchas) — hover it in your editor or read
\`node_modules/cyberui-2045/dist/index.d.ts\` before using an unfamiliar component. Don't guess.

Only cross-cutting facts that don't belong to any single component's own types are listed here:

- \`Button\` variants: \`primary | secondary | danger | ghost\`. \`Badge\` variants: \`primary | secondary | accent | success | error | warning | neutral\`. Different sets — \`Button\` has no \`accent\`, \`Badge\` has no \`danger\` or \`ghost\` (its transparent outlined style is \`neutral\`). Easy to mix up since both are status/action-ish components.
- \`Badge\` with \`clickable\` or \`onClick\` is an accessible button that stays a \`<span>\`: \`role="button"\`, \`tabIndex={0}\`, Enter/Space activate it by dispatching a real (bubbling) click. It accepts any \`<span>\` attribute, so give an icon-only clickable badge an \`aria-label\`; explicit \`role\`/\`tabIndex\`/\`aria-*\` win, and your \`onKeyDown\` runs first (\`preventDefault()\` skips activation).
- \`Table\` does not sort or select rows. Sort \`data\` yourself, put a \`<button>\` in the column's \`header\`, set the column's \`ariaSort\`, and use \`getRowProps\` for \`data-*\`, \`aria-current\` and a selected-row \`className\`. You don't need a hand-written \`<table>\` for this.
- Full machine-readable prop reference for every component and hook: \`node_modules/cyberui-2045/dist/component-manifest.json\`. Grep it for a component name before writing code against it if you're not confident of its exact props.

### Hooks

\`\`\`tsx
import { useCyberNotifications, useAnimatedProgress, useCyberScrollbar, usePrefersReducedMotion } from 'cyberui-2045';

// Toast notifications — showNotification(type, title, message, options?)
// type: 'success' | 'warning' | 'error'
const { showNotification } = useCyberNotifications();
showNotification('success', 'Access Granted', 'Welcome back, runner.');
showNotification('error', 'Breach Detected', 'Sector 7 compromised.', { duration: 5000 });

// Oscillating value for loading/pulse animations (min → max → min loop)
const value = useAnimatedProgress({ min: 5, max: 95, speed: 30 });

// Apply cyberpunk scrollbar styles to a scrollable element
const ref = useCyberScrollbar();

// true while the user prefers reduced motion; re-renders when the setting changes.
// Use it to switch off inline-style animations that CSS can't reach.
const reduceMotion = usePrefersReducedMotion();
\`\`\`

### Notifications (requires provider)

\`\`\`tsx
import { CyberNotificationProvider, useCyberNotifications } from 'cyberui-2045';

// Wrap your app once
<CyberNotificationProvider>
  <App />
</CyberNotificationProvider>

// Then anywhere inside:
const { showNotification } = useCyberNotifications();
showNotification('success', 'Upload Complete', 'Neural data synced.');
\`\`\`

### Theming — CSS token overrides

Override in your global CSS (after importing cyberui-2045/styles.css):

\`\`\`css
:root {
  --color-primary: #ff005d;        /* neon pink  */
  --color-secondary: #00fff9;      /* cyan       */
  --color-accent: #fffb00;         /* yellow     */
  --color-success: #00ff9e;        /* green      */
  --color-error: #ff4f4f;          /* red        */
  --color-warning: #ffaa00;        /* orange     */
  --color-base: #1a1a2e;           /* page background */
  --color-surface: #2d2d44;        /* card / component surface */
  --color-border-default: #3c3c5e; /* borders    */
  --color-default: #e0e0e0;        /* primary text */
  --color-muted: #9797b5;          /* secondary text */
  --color-inverse: #1a1a2e;        /* inverted text */
}
\`\`\`

### className overrides

Most components accept a \`className\` prop (TabNavigation takes more specific ones, such as \`containerClassName\`; Notification takes none) merged via \`tailwind-merge\` — your classes win on conflict.

\`\`\`tsx
<Button className="w-full mt-4">Full width</Button>
\`\`\`

No Tailwind in your app? Pass your own CSS class names; \`className\` is added to the component's main element (usually its outer wrapper; the native control for Input/Select/Combobox, the panel for Modal/Drawer, the bubble for Tooltip; LinearProgress needs \`fullWidth\`, or \`className\` replaces its width). Tailwind utilities only work if your app compiles Tailwind — \`cyberui-2045/styles.css\` is a fixed, prebuilt stylesheet, so don't rely on any particular utility being in it.

\`\`\`tsx
// plain CSS: .full-width { width: 100%; margin-top: 1rem; }
<Button className="full-width">Full width</Button>
\`\`\`

### cn() utility (re-exported)

\`\`\`tsx
import { cn } from 'cyberui-2045';
// clsx + tailwind-merge — compose className strings in your own components
const cls = cn('base-class', isActive && 'active', className);
\`\`\``;
}
