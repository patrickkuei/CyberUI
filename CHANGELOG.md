# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.9.0] - 2026-12-25

### Added

- **`Table` / `getRowProps`** — extra attributes for each body row: `data-*`, `id`, `aria-current` for a selected row, a merged `className`, a roving `tabIndex`. The return type is exported as `TableRowProps`.
- **`Table` / column `ariaSort`** — sets `aria-sort` on that column's header cell. `Table` still leaves the sorting itself to you.
- **`Modal` / `footerHint`** — replaces the `> ESC to abort` text in the default footer. Pass `null` for none.
- **`LinearProgress` / `ariaLabel`, `ariaLabelledBy`** — name the bar for screen readers. There was no way to do it before.
- **`Badge` / `disabled`** — turns off a clickable badge: no click, Enter or Space, out of the tab order, announced as unavailable, and faded. No effect on other badges (#117).

### Fixed

- **Glow animations / colour tokens** — the glow on an open `Modal` or `Drawer`, and the other colour-cycling animations, now follow your `--color-*` overrides. A second copy with fixed colours used to win (#124).
- **`DatePicker` / days outside the month** — readable now: 4.72:1 instead of 1.63:1 (#116).
- **`Image` / "Loading..." text** — uses the default text colour, so it is readable on its gradient (#116).
- **`Input`, `Select` / errors are announced** — an error that appears now has `role="alert"`, as in `FormField` (#121).
- **`Select` / error and helper text** — tied to the field with `aria-describedby`, and `aria-invalid` is set while there is an error (#129).
- **`Slider` / touch drag** — a drag no longer stops part-way inside something that scrolls. A vertical swipe that starts on the track still scrolls the page (#127).
- **`Toggle` / knob position** — the knob stays in its track when you size or pad the label (#135).
- **`Steps` / decorative glyphs** — the arrows and markers are hidden from screen readers (#122).
- **`FormField` / child state** — no longer clears an `aria-required` or `aria-invalid` that the child sets itself.
- **`Modal` / Escape hint** — `> ESC to abort` no longer shows when `closeOnEscape` is `false`.
- **`Modal`, `Drawer` / Tab stays inside** — both set `aria-modal`, but Tab walked out into the page behind. Tab and Shift+Tab now wrap inside the open panel, and only the top dialog does this when two are open. A control that handles Tab itself, or a menu or listbox drawn over the dialog, keeps its own behaviour (#123).
- **`Modal`, `Drawer` / focus after the parent closes them** — setting `isOpen` to `false` yourself, or unmounting the open dialog, now returns focus to the element that opened it, like Escape and the close button already did. As before, this applies when the last input was the keyboard (#130).
- **`Modal` / mounted already open in StrictMode** — `{open && <Modal isOpen … />}` stayed in its opening state in development, with its title and body invisible and no focus. It now opens normally.
- **`Toggle` / accessible name** — a `Toggle` with a `label` and no `id` had no accessible name, although its own example is written that way. It now generates an id when you don't pass one (#120).
- **`Toggle` / keyboard focus** — the switch now shows a 2px ring when it has keyboard focus. The ring had a colour but no width. On `secondary` and `accent` it takes the other one's colour, so it still shows when the switch is on (#126).
- **`Checkbox` / keyboard focus** — the box now shows the same 2px ring as `RadioGroup` when it has keyboard focus. Nothing was drawn before.

## [2.8.0] - 2026-10-16

### Added

- **`Badge` / `variant="neutral"`** — an outlined badge for quiet labels: transparent background, `border-default` inset ring and default text (it keeps the same box size as a filled badge). Clickable neutral badges turn secondary on hover (#62).
- **`Badge` / `shadow` prop** — default `true` (unchanged look); `shadow={false}` drops the resting drop shadow. A clickable badge keeps its hover effect (#62).
- **`Badge` / `shape` prop** — `'pill'` (default, unchanged), `'rounded'` or `'square'` (#62).
- **`Badge` / span attributes** — standard `<span>` attributes in its props type: `BadgeProps` now extends the span's HTML attributes (except `onClick`, `children` and `className`, which keep their types), so `<Badge aria-label="…">`, `id`, `data-*`, `role`, `tabIndex` and key handlers type-check. Badge already passed them through at runtime (#112).
- **`Modal` / responsive `size`** — `size` accepts a `ResponsiveValue`, e.g. `size={{ base: 'fullscreen', lg: '2xl' }}`; a breakpoint can switch between a width and `fullscreen` in either direction. An object without `base` uses `lg` below its first breakpoint (#94).
- **`Modal` / `size="2xl"`** — a step between `xl` (896px) and `fullscreen`: 1152px max width (#94).
- **`ModalSize` type** — exported from the package entry (#94).
- **`Timeline` / `TimelineItem`, `TimelineStatus`, `TimelineItemsProps`** — pass `TimelineItem`s to get a React-node `description` (code, links, notes), an optional `time` (omitted: no time element is rendered) and a `status` of `'neutral'` (unlit, no glow). `TimelineEvent` and `TimelineProps` are unchanged, and `React.ComponentProps<typeof Timeline>` still gives `TimelineProps`. One edge: a value annotated `typeof Timeline` must now accept `TimelineItemsProps`, so type a stand-in as `React.FC<TimelineProps>` instead (`Image` has the same rule) (#60).
- **`Tooltip` / `glow` prop** — default `true` (unchanged look); `glow={false}` removes the neon shadow from the panel and arrow and keeps the variant-coloured border, for tooltips next to dense content (#61).

### Changed

- **`--color-muted`** — lighter, `#8888aa` → `#9797b5`: a deliberate visual change so muted text (helper text, descriptions, placeholders, timestamps) meets WCAG AA on `--color-surface`: 4.72:1, up from 3.92:1 (6.02:1 on `--color-base`). Same hue; it still reads as secondary next to default text. A unit test keeps `default` and `muted` text at 4.5:1 or more on `base` and `surface`. Override `--color-muted` if you need the old value (#113).
- **`ModalProps['size']` type** — widened from the string union to `ResponsiveValue<ModalSize>`. Every value that compiled before still compiles and renders the same classes; only code that reads the type back as a plain string union (e.g. `Record<NonNullable<ModalProps['size']>, X>`) needs updating — use `Record<ModalSize, X>` (#94).
- **`BadgeProps['variant']` type** — gains `'neutral'`. Existing values are unchanged; only code that treats the union as complete (e.g. an exhaustive `Record` or `switch`) needs a `neutral` case (#62).
- **Stylesheet size** — `cyberui-2045/styles.css` grows by about 3 kB gzipped (now about 18 kB), mostly the breakpoint classes responsive props need (see Fixed) (#108).

### Fixed

- **Responsive props / prebuilt stylesheet** — responsive values like `size={{ base: 'sm', md: 'lg' }}` on Button, Badge, Card, Input, TabNavigation and about 20 other components had no effect above `base` with the prebuilt stylesheet, because their breakpoint classes (`md:py-2`, …) were built at runtime and never generated into `cyberui-2045/styles.css`. A build-time generator now gives Tailwind every class `getResponsiveClasses` can produce from the library's own maps. Your own maps passed to `getResponsiveClasses` still need your own Tailwind build (#108).
- **`Tooltip` / responsive `placement`** — with breakpoint classes now shipped, `placement={{ base: 'top', md: 'right' }}` positions the panel and its arrow on the right side at `md` and up. Plain placements render exactly as before (their internal class strings are longer) (#61, #108).
- **`Tooltip` / touch screens** — a tap on the trigger now toggles the tooltip immediately, even on a non-focusable trigger (a `span` or `div` label) that could not be opened by tapping at all before, and a tap outside closes it. Previously a tap could only open it through the browser's emulated hover after the `delay`, and a second tap left it open. Mouse and keyboard behaviour is unchanged (#61).
- **`Badge` / clickable keyboard and screen-reader access** — a badge with `clickable` or `onClick` is now announced as a button (`role="button"`), is in the tab order, activates on Enter and on Space (Space only after a keydown on the badge, like a native button), dispatches a real click that bubbles, and shows Button's focus ring. An explicit `role`, `tabIndex` or `aria-*` still wins. Non-clickable badges render the same DOM as before (#112).

## [2.7.1] - 2026-10-16

### Added

- **`npx cyberui-2045 --help`** — a top-level help (also `-h` and `help`) that lists the `init`, `templates` and `create` commands, one line each. `init --help` still prints the init options (#98).

### Changed

- **`npx cyberui-2045 --help` / `-h`** — no longer print the `init` options; they print the command list above. Use `npx cyberui-2045 init --help` for the init targets and flags (#98).

### Fixed

- **`init` (non-interactive, no target)** — run with no target flag where there is no terminal to show the menu (CI, piped input, an AI assistant's shell), `init` used to print its usage and exit 0 having written nothing, so a script or assistant that checks only the exit code assumed it worked. It now writes the message and usage to stderr and exits 2. Pass a target flag such as `--claude` or `--all` in those environments (#98).
- **`llms.txt`** — the AI coding assistant setup section now tells assistants to run `npx cyberui-2045 init` with their tool's flag, since a bare `init` exits 2 in their shell (#98).
- **`npx cyberui-2045 create`** — now runs `npx --yes tiged` instead of `npx tiged`, so npx doesn't stop to ask "Ok to proceed?" before downloading tiged. An AI assistant's non-interactive shell can't answer that prompt, so `create` stalled there (patrickkuei/cyberui-templates#57).
- **README and `llms.txt`** — the by-hand template fork command is now `npx --yes tiged …`, matching `create` and the templates site (patrickkuei/cyberui-templates#59).
- **`TabNavigation` scroll mode** — overflowing tabs now show a thin themed scrollbar (`--color-border-default` thumb, `--color-secondary` at 50% on hover) instead of the browser's default white one. The `scrollbar-*` classes it carried came from a plugin the build doesn't include, so they did nothing; the styling now comes from plain CSS in `@layer components`, so a scrollbar utility passed through `containerClassName` still wins (#96).
- **Package doc comment in `index.d.ts`** — said "All 21 components" and left out 12 of the 33, including `Table`, `Pagination` and `Tooltip`. The list is now generated from the component manifest by `npm run docs:generate`, and a unit test fails if it drifts. The guide `init` writes no longer gives a count either ("every component and hook") (#95).
- **`init` usage guide and README: `className` without Tailwind** — say what to do in an app that only imports `cyberui-2045/styles.css`: pass your own CSS class names, which land on the component's main element (with the exceptions listed), and don't rely on any particular Tailwind utility being in the prebuilt stylesheet. `FormField`'s JSDoc shows a plain-CSS example too (#97).

## [2.7.0] - 2026-10-09

### Added

- **`LinearProgress`** — `animate` prop (default `true`). `animate={false}` drops the width transition, so a bar driven every frame (for example from a `requestAnimationFrame` loop) tracks `progress` exactly instead of lagging behind it (#34).
- **`usePrefersReducedMotion`** hook — returns `true` while the user's OS or browser asks for reduced motion (`prefers-reduced-motion: reduce`) and re-renders when that changes. It returns `false` on the server and during hydration, then updates, so it never causes a hydration mismatch. Use it to gate inline-style animations that CSS can't reach (#4).
- **`Image`** — built-in stand-in for an image with nothing to show. With no `src` (missing or empty) and no `fallback`, `Image` renders a neon panel instead of an `<img>`; `fallbackStyle` picks `gradient` (default, static) or `scanline` (a line sweeping down the panel). The panel has `role="img"` with `alt` as its name (with an empty `alt` it is hidden from assistive technology), takes `size` and `className`, and ignores `preview`. It uses a new `.animate-scanline-sweep` utility and `scanline-sweep` keyframe (#3).
- **`Image`** — the `fallback` URL is now also shown when `src` is missing or empty, not only when `src` fails to load (#3).
- **`Carousel`** — slides without a `src` render the `Image` stand-in, styled by a new Carousel-level `fallbackStyle` prop. The stand-in's own corner brackets are hidden inside a Carousel, which draws its own (#3).
- **Demo Application** — `Table` now appears in the `Console` tab, driven by the archive filter and the `Pagination` control above it, with an empty state for filters that match nothing.
- **`init --inline`** — new flag that pastes the whole usage guide into the tool's main instruction file between the `cyberui-2045` markers (`CLAUDE.md`, `GEMINI.md`, `.cursorrules` or `.github/copilot-instructions.md`) instead of giving it a file of its own. The interactive prompt asks "own file (recommended) or inline?" once, when any selected tool has an own-file mode, with own file preselected (#53).
- **`init --gemini`** — new target for Gemini CLI, included in `--all`. The guide goes in `.gemini/cyberui.md` and `GEMINI.md` gets a marked block with one import line, `@./.gemini/cyberui.md`; with `--inline` the guide is pasted into `GEMINI.md`. A `GEMINI.md` that already has the pasted guide has that block replaced by the import line (#53).
- **`init --cursor` / `init --copilot` own-file mode** — Cursor gets `.cursor/rules/cyberui.mdc` with `alwaysApply: true` frontmatter; Copilot gets `.github/instructions/cyberui.instructions.md` with `applyTo: "**/*.ts,**/*.tsx,**/*.js,**/*.jsx,**/*.css"`. The version heading sits right under the frontmatter (#53).
- **`init --help`** — lists the targets, where each one puts the guide, and the `--inline` and `--dry-run` options (#53).
- **`docs/agent-instruction-files.md`** — what Claude Code, Gemini CLI, Cursor, GitHub Copilot and `AGENTS.md` each support for instruction files, with links to their docs, and how `init` uses it (#53).
- **`ImageFallbackStyle`, `ImageSize`, `CarouselTransition`** — now exported from the package entry (#50).
- **`npx cyberui-2045 templates`** — lists the app templates (name, description and a live preview of each) and links the cyberui-templates repository, which has the current list (#72).
- **`npx cyberui-2045 create <template> [dir]`** — starts a new app from a template by running `npx tiged` for you. It accepts only known template names and a plain directory name (letters, digits, `. _ - / \`), refuses a directory that exists and is not empty, and supports `--dry-run` and `--help` (#72).
- **`init` points to `templates`** — the last line of `init`'s output now mentions `npx cyberui-2045 templates`. The files `init` writes are unchanged (#72).
- **Install message points to `templates`** — the message printed after `npm install` now also lists `Starter apps → npx cyberui-2045 templates`. It is still not printed under `CI` (#83).
- **Storybook "Design Tokens" page** — now documents which colour tokens each component reads (by token and by component), how to re-theme a subtree, and the global rules `styles.css` applies to the page. A unit test keeps the table in step with the component sources (#64).
- **`cyberui-2045/component-manifest.json`** — now exported from the package, so tools can read the component list without building a path into `node_modules` (#63).
- **README, Storybook and demo** — the README has a Templates section (with the `tiged` fork command), and the Storybook welcome page and the demo header link to the templates site (#69).
- **`llms.txt`** — a Templates section: when to use a template, the two current templates, the `npx tiged` fork command and links to the repository and the site (#71).
- **`LinearProgress` `fullWidth` prop** — default `false`. When set, the bar fills its container (`w-full`) and `className` is merged after the base classes, so `w-64` overrides the width and `my-4` leaves it unchanged (#67, #89).
- **`ImageStandInProps`, `CarouselStandInData`, `CarouselSlideData`, `CarouselStandInProps`** — types for an `Image` or Carousel slide with no `src`. A Carousel `images` array can mix slides with and without a source (#91).
- **`npm run check:compat`** — a backward-compatibility guard that compares the build with the last released version's public surface (exports, props and exported type members, function signatures, library CSS custom properties) and with a fixture of 2.6-style consumer code, and fails CI and the `/release` procedure on any break in a minor or patch release. Reviewed exceptions go in `compat/allowed-changes.json` (#92).
- **Compatibility and deprecation policy** — a section in `CONTRIBUTING.md`: what counts as public API, how to deprecate, removal only in a major, and behaviour changes behind an opt-in prop (#92).

### Changed

- **`Image` and `Carousel` stand-ins take their no-source form through new types** — `ImageProps.src` and `CarouselImageData.src` stay required strings, as in 2.6.0, so code that reads them keeps compiling. Leave `src` out via `ImageStandInProps` or `CarouselStandInData`, or pass `src=""` (#3, #91).
- **`Slider` is now a generic function component** — `Slider<V extends SliderValue>` with a matching `SliderProps<V>`, so `onValueChange` receives a `number` for a single-thumb slider and a `[number, number]` for a range slider instead of the `number | [number, number]` union. Values typed as `SliderValue` are still accepted. `typeof Slider` is no longer `React.FC<SliderProps>`, which only matters for code that used it as a type.
- **Reduced motion: open/close animations fade** — with `prefers-reduced-motion: reduce`, `Modal`, `Drawer`, `DropdownMenu`, `DatePicker`, the `TabNavigation` dropdown and the `Image` preview open and close with a 150ms opacity fade instead of scaling, sliding or the CRT power-on/off. Consumer-supplied `animation.openDuration`/`closeDuration` are capped at 150ms in that mode, and the close timers of `DropdownMenu`, `DatePicker` and `TabNavigation` went from 180ms to 150ms (#4).
- **Reduced motion: toasts fade** — `CyberNotificationProvider` toasts fade in and out in 150ms instead of sliding (#4).
- **Reduced motion: decorative loops stop** — the scan line and spin animations, the idle `Modal`/`Drawer` glow loops (which hold a static glow instead), `Skeleton` and loading pulses, `Steps` chevron pulses, and hover zoom on `Image` thumbnails are off. `Button`'s press scale, `Toggle`'s knob slide and `Accordion`'s chevron and panel transitions also stop. The new `usePrefersReducedMotion` hook handles the ones set through inline styles (#4).
- **`Carousel` under reduced motion** — autoplay does not advance, and resumes after an image preview closes only when motion is allowed. `matrix` and `signal-glitch` transitions render as `fade`, and `slide` changes slides without sliding (#4).
- **`useCyberScrollbar` under reduced motion** — the velocity glow and arrow animation are skipped and transitions are off (#32).
- **`useResponsiveValue`** — components using a responsive value now re-render only when the active breakpoint changes, not on every pixel of a window resize (#52).
- **`init --claude` adds the guide as an import** — the guide now goes in its own file, `.claude/cyberui.md`, and `CLAUDE.md` gets only a marked block with one line, `@.claude/cyberui.md`, instead of about 150 pasted lines. Re-running after an upgrade rewrites only `.claude/cyberui.md`; a `CLAUDE.md` that already has the pasted guide has that block replaced by the import line, and `init` says so. `--dry-run` shows both files (#53).
- **`init --cursor` and `init --copilot` write their own rule file by default** — instead of pasting the guide into `.cursorrules` or `.github/copilot-instructions.md` (use `--inline` for that). A guide an older `init` pasted there is taken out once the rule file is written, together with the blank line next to it; the file is deleted only if the guide was all it held. `init` prints `Removed` or `Deleted` for it, and `--dry-run` shows the exact lines it would take out and the start of what stays. `AGENTS.md` still always gets the guide pasted in (#53).
- **`init --inline` while a guide file of its own exists** — `init` writes the inline block and prints a note about the own file (for Cursor and Copilot: that the tool now reads the guide twice) instead of deleting it (#53).

### Deprecated

- **`--gradient-primary`, `--gradient-secondary` and `--gradient-accent`** — deprecated, not removed. They are still declared (in an `@theme static` block, so they stay in `dist/cyberui-2045.css`) with their 2.6 values, so code that reads them, such as `bg-linear-(--gradient-accent)`, keeps working. No component reads them any more and they do not follow a scoped `--color-*` override; use `bg-linear-135/srgb from-accent from-10% to-secondary to-90%` instead. They will not be removed before 3.0 (#68, #90).
- **`LinearProgress` fixed-width default** — the width chosen by `size`, with any `className` replacing it, is deprecated; from 3.0 the bar fills its container and `size` sets the height only. Set `fullWidth` now to opt in (#67, #89).

### Fixed

- **`useCyberScrollbar`** — scrolling no longer re-renders the component that calls the hook; scroll state lives in refs and the visuals are updated directly (#32).
- **`useCyberScrollbar`** — on mobile the scrollbar is shown and hidden by toggling `display` on the existing element instead of being rebuilt, which also fixes it never returning to idle after the first scroll (#32).
- **`useCyberScrollbar`** — updates on window resize and content changes, in container and page-level mode, and restyles when the viewport crosses the 768px breakpoint (#32).
- **`useCyberScrollbar`** — `pageLevel` auto-detection no longer relies on a 0ms timeout: with `pageLevel` omitted the mode is decided in the first post-commit effect, and `pageLevel={false}` starts up when a container attaches after mount (#32).
- **`useCyberScrollbar`** — page-level mode now also observes the single-element-child chain below `body` (for example `#root` in a `html, body, #root { height: 100% }` layout), so content growth inside a fixed-height wrapper is noticed without waiting for a window resize, up to a depth cap; a wrapper with more than one element child still ends the chain there (#51).
- **`Modal`** — the overlay wrapper no longer sets `aria-hidden`, which had hidden the whole dialog (title, content, close button) from screen readers; `aria-modal="true"` on the dialog already tells assistive technology to ignore the page behind it (#46).
- **`Image`** — the preview's close button now has an accessible name (`aria-label="Close preview"`) (#47).
- **`Image`** — error and fallback state now reset when `src` changes, instead of continuing to show a stale error/fallback panel while the new image loads (#49).
- **`Image`** — the stand-in panel now forwards `id`, `style`, `title`, `data-*` and `aria-*` props (`role`, `aria-label` and `aria-hidden` that the panel computes itself still take precedence) (#50).
- **`CyberNotificationProvider`** — fixed an infinite width-measurement loop when a toast's `scrollWidth` measured `0` (for example while hidden or off-screen); a zero-width measurement is no longer stored, and the toast re-measures via `ResizeObserver` once it has real size (#48).
- **`CyberNotificationProvider`** — toasts no longer apply their exit slide-out twice (a Tailwind `translate-x-*` class and an inline `transform` both moved the toast); movement is now driven only by the inline `transform` (#48).
- **`CyberNotificationProvider`** — toasts no longer apply their `scale(0.75)` shrink twice (a `scale-75` class and an inline `scale` both applied), which had shrunk toasts to about 0.56 instead of the intended 0.75 (#48).
- **`useResponsiveValue`** — reading the viewport during server-side rendering caused a hydration mismatch, since the first client render read the real viewport width immediately while the server always rendered `fallback`; it now uses `useSyncExternalStore` with a server snapshot, so the server render and the first client render both use `fallback`, and the real value applies right after mount (#52).
- **`package.json` is now exposed in the `exports` map** — `require('cyberui-2045/package.json')` now resolves instead of throwing `ERR_PACKAGE_PATH_NOT_EXPORTED`, so tools that read the installed version can find it.
- **`Image` preview overflowed its frame on small screens** — the enlarged image was capped at `95vw`/`95vh`, but the overlay has 1rem of padding on every side, so on short or narrow viewports the image stuck out past the frame that carries the border, glow, corner accents and caption. It is now capped at `calc(100vw - 2rem)` by `calc(100vh - 2rem)`.
- **`Image` `preview` default documented correctly** — the JSDoc and Storybook table said `false`, but the default has always been `true`. Behaviour is unchanged.
- **`Image` stories** — `Gallery Layout` and `All Sizes` no longer shrink their images on narrow screens (and `All Sizes` no longer claims pixel sizes `size` never set), and the stand-in stories centre their custom-size examples.
- **`init` wrote the wrong version on Windows** — `bin/init.js` built the `package.json` path from `URL.pathname`, which is `/C:/…` on Windows and can't be opened, so it silently fell back to a hard-coded `2.6.0` and the guide's `cyberui-2045 vX.Y.Z` heading was wrong for any other version. It now uses `fileURLToPath`, and the hard-coded fallback is gone: if `package.json` can't be read, `init` exits with an error instead of guessing (#53).
- **`init` appended a second guide to a file with a broken marker** — a start marker without an end marker got a new block appended after it, and an end marker before the start marker made the replacement copy text. Now a file with a lone or out-of-order marker is left alone: `init` skips that tool, says which file to fix, and exits with code 1 (#53).
- **`init` reported an empty marked block as `Migrated`** — a start marker directly followed by an end marker is now filled and reported as `Updated` (#53).
- **`init` and CRLF files** — `init` wrote LF line endings into CRLF files and rewrote an up-to-date CRLF guide on every run. It now keeps each file's line endings, so an up-to-date CRLF file is reported `Unchanged` and not rewritten (#53).
- **`init` checks its own install first** — the package version is read before any prompt, so a broken install fails before you answer questions (#53).
- **`init --agents --inline` warns** — `--inline` with no selected tool that has an own-file mode prints a one-line warning instead of being silently ignored (#53).
- **`getUsageContent()` had a stale default version** — `bin/usage-content.js` defaulted to `2.6.0`, so a caller that forgot the version got a wrong heading. The version is now required, and the `/release` step that bumped the default is gone (#53).
- **`CyberNotificationProvider`** — toasts at `bottom-left` and `bottom-right` rendered below the viewport, because each toast was placed with `top` inside a zero-height container. They now anchor with `bottom` and stack upward; top positions are unchanged (#66).
- **Scoped colour overrides** — overriding `--color-accent`, `--color-secondary` or `--color-primary` on a wrapper now re-colours the gradients inside it: the primary `Button`, `GradientText`, `Notification`, `Pagination`, `Steps`, `TabNavigation` and `Toggle` (#68).
- **Scoped colour overrides under reduced motion** — the static glow `Modal` and `Drawer` show with `prefers-reduced-motion: reduce` ignored a scoped `--color-accent` or `--color-error`, because it read a shadow variable that resolves at `:root`. It now follows the scoped colour; the default glow is unchanged (#68).
- **`CyberNotificationProvider`** — toasts shown in the same millisecond no longer share an id, so they no longer trigger React's duplicate-key warning or dismiss, auto-hide and resize together. Ids now come from a per-provider counter instead of `Date.now()` (#81).
- **`llms.txt`** — the Agent Guide link pointed at the nonexistent `main` branch (now `master`), and the file is now included in the published package (#71).
- **`AGENT.md` page-background advice** — it said to set the page background with a class such as `bg-slate-900`, which has no effect: `styles.css` already paints `html` and `body` with `--color-base` in a later cascade layer than Tailwind's utilities. It now says to override `--color-base` or write an unlayered `body` rule (#85).
- **Demo app** — the header tagline and the "Browse the templates" line were invisible at `md` and up, and the Home tab's feature headings on phones, because `text-base` sets the text colour to the page background (`--color-base`) as well as the size. They use `text-(length:--text-base)` now, and a unit test fails if bare `text-base` returns to the source (#87).

## [2.6.0] - 2026-09-25

### Added

- **`Table`** component — a cyberpunk-styled, semantic data table for lists of records, deliberately scoped narrow: a single `Table` with `columns`/`data` props (no separate `TableHeader`/`TableRow`/`TableCell` subcomponents), matching `Card`/`Divider`'s existing border and glow treatment. `columns` entries take `{ key, header, render?, align?, width? }` — `render` overrides the default `row[key]` lookup for computed/composite cells. Neon header row (`text-secondary` on a `bg-surface`/`border-accent` bar), an inset-glow hover state on body rows via the existing `--color-secondary` token, and an optional `variant="striped"` alternating row tint. `size` supports responsive values (new `RESPONSIVE_SIZE_MAPS.table` entry) for cell padding/text size. `Table`, `TableProps<T>` and `TableColumn<T>` are generic over the row type, inferred from `data`, so `render`/`getRowId`/`onRowClick` receive typed rows and rows can be declared as `interface`s or contain non-renderable fields like `Date` (a column without `render` only accepts a `key` whose value is directly renderable); `TableRowData` is the default for untyped usage. Optional `caption` (rendered above the table, padded like the cells) or `ariaLabel` for the accessible name, and a `getRowId` accessor for stable row keys. An empty table keeps its shape: the body is about three rows tall at each `size` (new `RESPONSIVE_SIZE_MAPS.tableEmpty` entry), filled with a faint static diagonal hatch (new `bg-no-signal` class) behind the centered `emptyMessage`, which accepts any React node. `onRowClick` makes rows keyboard-focusable (`Tab`, with an accent focus ring) and activatable via click or `Enter`/`Space` pressed on the row itself — controls rendered inside a cell keep their own keyboard behavior — without changing a row's native ARIA semantics. Sorting, filtering, pagination, and virtualization are explicitly out of scope for this first slice (pair with the existing `Pagination` component for paged data).
- **`Pagination`** component — a cyberpunk-styled page control for list/table views with more results than fit on one page. Always controlled via `currentPage`/`onPageChange`. Defaults to `compact` ellipsis-collapsing (`siblingCount`/`boundaryCount` tunable) so large page counts collapse distant pages behind an ellipsis, keeping boundary pages and a window around the current page visible; `compact={false}` renders every page. `showPrevNext` toggles Previous/Next controls, `variant` (`primary`/`secondary`/`accent`) reuses Button/Badge's palette for the active-page highlight and hover glow, and `size` supports responsive values (new `RESPONSIVE_SIZE_MAPS.pagination` entry). Page/Previous/Next controls are native `<button>`s in normal tab order with `aria-current="page"` on the active page; `Home`/`End` jump to the first/last page from anywhere inside the control.
- **`Slider`** component — a cyberpunk-styled slider for single-value or two-thumb range selection (volume, brightness, price range), with a neon-glow track fill matching `LinearProgress`'s gradient treatment. `value`/`onValueChange` (controlled) or `defaultValue` (uncontrolled) accept either a single number (single-thumb mode) or a `[min, max]` tuple (two-thumb range mode, thumbs can't cross). Supports `min`/`max`/`step`, `variant` (`primary`/`secondary`/`accent`, reusing Button/Badge's palette), a responsive `size` (new `RESPONSIVE_SIZE_MAPS.slider` entry), `showValue`/`formatValue`, and drag-to-set via pointer events on the track or either thumb. Each thumb is a `role="slider"` with `aria-valuenow`/`aria-valuemin`/`aria-valuemax` wired the same way as `LinearProgress`/`CircularProgress`. Full keyboard support: `ArrowRight`/`ArrowUp` and `ArrowLeft`/`ArrowDown` step by `step`, `PageUp`/`PageDown` step by `step * 10`, `Home`/`End` jump to `min`/`max`.
- **`Drawer`** component — a cyberpunk-styled slide-in side panel for mobile nav, filters, or detail views without a full page navigation. Shares `Modal`'s controlled `isOpen`/`onClose` pattern, overlay backdrop, Escape/overlay-click dismissal (`closeOnOverlayClick`/`closeOnEscape`), body scroll lock, and RGB/danger glow border treatment. `side` (`left`/`right`/`top`/`bottom`, default `right`) picks the edge the panel slides in from; `size` (`sm`/`md`/`lg`/`xl`/`full`) sets panel width for `left`/`right` or height for `top`/`bottom`. The panel translates in from offscreen instead of Modal's scale/fade, per the CRT-boot animation family. `role="dialog"`/`aria-modal="true"` with `aria-labelledby` wired to the title (or `aria-label` when no title is set).
- **`Combobox`** component — a cyberpunk-styled searchable dropdown for long option lists (country pickers, tag search), extending `Select`'s controlled-value pattern with `Input`'s focus-glow styling. A text input filters `options` by label substring as the user types, following the WAI-ARIA combobox pattern (`role="combobox"` + a `listbox` popup with `aria-activedescendant`) so arrow keys move a highlight without moving DOM focus off the input. `value`/`onValueChange` (controlled) or `defaultValue` (uncontrolled) manage the committed selection; the full option list stays visible on focus until a keystroke narrows it. `allowCustomValue` lets typed text that doesn't match any option commit as-is (on Enter or blur) instead of reverting — text that exactly matches an option's label still selects that option, and an emptied field commits as an empty value so it can be cleared. Keyboard support: `ArrowDown`/`ArrowUp` move the highlighted option (wrapping, skipping disabled options), `Home`/`End` jump to the first/last match, `Enter` selects the highlighted option (or commits/reverts per `allowCustomValue`), and `Escape` reverts to the last committed value's label. `variant` (`primary`/`secondary`/`danger`/`ghost`) and responsive `size` reuse `Input`/`Select`'s existing vocabulary.
- **`DatePicker`** component — a cyberpunk-styled single-date picker: a read-only text-input trigger (matching `Input`'s variant/size vocabulary) that opens a keyboard-navigable calendar grid popover (matching `Modal`/`Select`'s overlay treatment). `value`/`onValueChange` (controlled) or `defaultValue` (uncontrolled) manage the selected `Date`; `minDate`/`maxDate` bound selectable days, rendering out-of-range cells dimmed and disabled. Reuses `DropdownMenu`'s click-outside/staged open-close popover mechanics. Selected day gets a neon `bg-accent` highlight; today gets an accent glow ring via `aria-current="date"`. Full keyboard support: `ArrowDown`/`Enter`/`Space` on the trigger opens the calendar; inside the grid, `ArrowLeft`/`ArrowRight` move focus a day at a time, `ArrowUp`/`ArrowDown` a week at a time, `Home`/`End` jump to the start/end of the focused week, `PageUp`/`PageDown` step a month, `Enter`/`Space` selects the focused day, and `Escape` closes the calendar and returns focus to the trigger. Ships with single-date selection only — range mode is a natural follow-up.
- **`DropdownMenu`** component — a cyberpunk-styled dropdown/context menu anchored to a trigger element, for row actions and context menus attached to a button. Reuses `TabNavigation`'s dropdown anchor+menu pattern internally (click-outside close, viewport-aware alignment, staged open/close transition). `trigger` accepts either a single React element (cloned with the required `onClick`/`aria-*` wiring) or a render prop for full control. `items` takes `{ label, icon?, onClick?, disabled?, danger? }` entries, with `danger` reusing `Button`'s destructive-action styling. Supports controlled (`open`/`onOpenChange`) or uncontrolled usage, `align` (`start`/`end`, auto-flips on overflow), and a responsive `size` (new `RESPONSIVE_SIZE_MAPS.dropdownMenu` entry). Full keyboard support: `ArrowDown`/`ArrowUp` on the trigger opens the menu focused on the first/last item; inside the menu, `ArrowDown`/`ArrowUp` move focus via roving tabindex (wrapping, skipping disabled items), `Home`/`End` jump to the first/last item, `Enter`/`Space` activates the focused item, and `Escape` closes the menu and returns focus to the trigger.
- **Demo Application** — added a new `Console` tab (`src/demo/ConsoleTab.tsx`) curating the 8 components that had never appeared anywhere in the demo app (`Accordion`, `Avatar`, `DropdownMenu`, `FormField`, `Pagination`, `RadioGroup`, `TabNavigation`, `Tooltip`), framed as an operative-records archive terminal split into an "Operative Dossier" and "Archive Navigation" section. Also added `Slider`/`Combobox`/`DatePicker` to `ElementsTab`'s new "Advanced Controls" section and `Drawer` to `InteractiveTab`'s new "Side Panel Access" section, so all 32 components that existed at that point appear somewhere in the demo app instead of only 28. (`Table` isn't in the demo app yet.)

### Fixed

- **⚠️ Published package unusable with any bundler since `2.4.0` (#33)** — `import { Button } from 'cyberui-2045'` failed in Vite, esbuild and Rollup with `UNRESOLVED_IMPORT`. The ESM build (per-module output since `2.4.0`'s tree-shaking fix) emitted bundled copies of `clsx`, `tailwind-merge` and React's JSX runtime under `dist/node_modules/` and `dist/_virtual/`, and imported one shared file from `dist/constants/`, none of which were in the published `files` list (npm also always strips `node_modules` from a tarball). All `dependencies` and `peerDependencies`, including subpaths like `react/jsx-runtime`, are now kept external, and `dist/constants` is published.
- **Library no longer ships its own copy of React's JSX runtime** — the ESM build used to bundle the JSX runtime from whichever React it was built with (React 19), rather than importing the consumer's `react/jsx-runtime`. React 18 is a supported peer dependency, and React 19's JSX runtime emits elements React 18 doesn't recognise. It now imports `react/jsx-runtime` from the consumer's own React.
- **`require('cyberui-2045')` returned an empty object** — the CommonJS entry was a UMD file named `dist/index.js` inside a `"type": "module"` package, so Node loaded it as ESM, where it fell through to its browser-globals branch and exported nothing (silently, since at least `2.3.0`). It's now emitted as `dist/index.cjs`, and `main`/`exports.require` point there.
- **Added `scripts/check-package.js` (`npm run check:package`), run in CI after the library build** — fails if any relative import in a published file points outside the actual `npm pack` file list, if any bare import isn't a declared dependency or peerDependency, or if `require()`-ing the CommonJS entry yields no exports. Each of the three bugs above would have failed it.
- **`npm run type-check` never checked anything** — it ran a plain `tsc --noEmit` against the root `tsconfig.json`, which lists no files and only references the app/node projects, which that command doesn't follow. It always passed, including in CI, and 13 type errors had built up unnoticed (one in `DropdownMenu`, the rest in the `SegmentedProgress` and `Slider` stories). It now checks `tsconfig.app.json` and `tsconfig.node.json` explicitly, and those errors are fixed.
- **`TabNavigation` dropdown timers leaked past unmount** — `TabDropdown`'s `toggleOpen`/outside-click handlers scheduled `setTimeout` callbacks for the staged open/close animation but never cancelled them, so a callback could still fire `setState` after the component (or, in CI, the whole test environment) had already torn down — surfacing as a flaky "window is not defined" crash. Both timers are now ref-tracked and cleared on unmount and before each new timer is scheduled.
- **`Button` (`variant="primary"`) grew 4px in each direction when `disabled` (#35)** — the enabled state had `border-none` and the disabled state `border-2`, so toggling `disabled` shifted the surrounding layout. Disabled primary now draws its outline as a 2px inset ring instead of a border, so both states keep enabled primary's existing size. Enabled primary's size is unchanged.
- **`Button` (`variant="primary"`) no longer blinks when `disabled` toggles** — the gradient was the button's `background-image`, which can't transition, so it cut out instantly and left the button nearly invisible for a frame before the disabled style faded in. The gradient now stays in place in both states, and a dark cover layer fades in over it over the same 300ms as the rest of the button, like the other variants' neon. The gradient is still the button's own background, so overriding it via `className` works as before.
- **⚠️ Regression since `2.3.0` (published) — `Badge` text was invisible for `variant="primary"` when nested in a default-variant `Card`.** `Badge` never set its own text color, relying entirely on inherited `color`; `Card`'s default/small/accent variants all set `text-primary` as a fallback color for children that don't set their own, which exactly matches `variant="primary"`'s `bg-primary` fill, making the label unreadable. Both changes landed in the *same* `2.3.0` commit — one fixing Badge's font-size bug (below) by removing its hardcoded `text-base`, the other adding Card's `text-primary` fallback "so content is readable on dark backgrounds" — each reasonable in isolation, but together they've left this broken in every published version since: `2.3.0`, `2.3.1`, `2.4.0`, and `2.5.0`. Every `Badge` variant now sets its own contrasting text color explicitly via `text-inverse` — a token that was already declared in `src/index.css` for exactly this purpose ("text on a bright/colored fill") but had never actually been used anywhere, so nobody reached for it. Deliberately not `text-base`, which happens to share `--color-base`'s value here but would silently override the `size` prop's `text-xs`/`text-sm` sizing (the exact regression already fixed once before, see the "Badge font size" entry below) — `--color-base` collides with Tailwind's own `base` font-size step, and can't be renamed away from it since it's a published, "guaranteed stable" theming token (README.md's Customization section).
- **Audited every remaining `text-base` usage in the library for the same collision, after the `Badge` regression above.** Testing confirmed the cascade winner between `text-base` and another color class on the same element isn't reliably predictable from reading the code — in different components today, `text-default`/`text-muted`/`text-error` happen to beat `text-base`, while `text-accent` happens to lose to it, for reasons internal to how Tailwind currently orders its generated output, not any rule a future change is guaranteed to preserve. Rather than leave the rest as "currently correct by accident," every `text-base` usage in the library was converted to whichever safe form matches its actual intent — `text-(length:--text-base)` where it's only ever meant to set size (`Badge`, `Checkbox`, `RadioGroup`, `SectionTitle`, `Timeline`, and the `input`/`card`/`skeleton`/`tooltip`/`formField`/`accordion`/`pagination` entries in `RESPONSIVE_SIZE_MAPS`), or `text-inverse` where it's deliberately used for dark-on-bright contrast (`Notification`, `Image`'s preview badge, `Button`, `Pagination`, `DropdownMenu`'s danger-hover state) — `text-inverse` was already declared in `src/index.css` for exactly this purpose but had never been used anywhere until now. No visible change for the cases that already rendered correctly — verified against the demo app and the full test suite — this removes the underlying ambiguity everywhere instead of leaving it to resurface the next time an unrelated change shifts Tailwind's output order.
- **Considered renaming `--color-base` outright** (it's the actual root cause: this project's own token collides with Tailwind's `base` font-size step) but confirmed it's documented in README.md's Customization section as a published, "guaranteed stable across minor versions" theming token, and is present in the published `2.5.0` package — a consumer could have `:root { --color-base: <their color>; }` in their own app right now. Renaming it would silently break that override with no error, which isn't something to fold into a routine bugfix pass; kept the name and treated the collision as permanent instead (see `text-(length:--text-base)`/`text-inverse` above).
- **Added `src/utils/tokens.test.ts`** so this class of bug can't recur silently: one check fails the build if a new `--color-*` token's name collides with a Tailwind default color name or scale step (with `base` as the sole, documented, grandfathered exception — see its comment for why); another fails the build if a declared token is never actually referenced anywhere in `src/` (this is exactly how `--color-inverse` sat unused above). Also added a short pointer in `CLAUDE.md` to check `src/index.css`'s `@theme` block — which now carries a top comment explaining both rules — before adding or reaching for a design token.

### Changed

- **Extracted `src/hooks/useDialogBehavior.ts`**, a shared staged-open/close + Escape + click-outside + focus-restore + ref-counted body-scroll-lock hook, and migrated `TabNavigation`'s dropdown mode, `DropdownMenu`, `Modal`, `DatePicker`, and `Drawer` onto it — each previously hand-rolled an independent copy of this pattern, and the copies had already drifted from each other in real ways (issue #30). Fixed along the way: `Modal`'s staged timers were completely untracked (no ref, nothing cleared on unmount or before scheduling a new one — the exact bug class fixed for `TabNavigation` above); body scroll-lock had no ref-counting anywhere, so a `Modal` and `Drawer` open at once could have one's cleanup unlock scroll while the other was still visually open if closed out of LIFO order; `Modal`'s Escape listener wasn't stabilized against a fresh inline `onClose` the way `Drawer`'s already was, the same latent re-subscribe bug left unfixed. `TabNavigation`'s dropdown mode gains Escape-to-close and focus-restore-on-close, neither of which it had at all before. Every pre-existing test across all 5 components' own suites passes unchanged; `Modal.test.tsx` and `TabNavigation.test.tsx` gained new coverage for behavior their suites weren't exercising before (overlay-click/Escape/focus-restore/scroll-lock/unmount-timer-leak for `Modal`; Escape and focus-restore for `TabNavigation`, since that behavior is new).
- **`useDialogBehavior`'s focus-restore is keyboard-only** — it only fires after a keyboard-driven dismissal (Escape, or a keyboard-activated item select), never after a mouse/touch dismissal (outside click, overlay click, or a click-driven item select), since a pointer dismissal already tells the browser where focus should go. Tracked via a single page-wide input-modality listener (the same heuristic native `:focus-visible` uses), entirely inside the hook — none of the 5 migrated components needed to change for this.

## [2.5.0] - 2026-07-23

### Added

- **`Accordion`** component — a collapsible section list for FAQs, settings panels, and grouped content. `items` takes `{ id?, title, content, disabled? }` pairs; `mode` controls whether `single` (default, opening one panel closes any other) or `multiple` panels can be open at once, with `defaultOpenIds`/`openIds`/`onOpenIdsChange` for uncontrolled or controlled usage. Keyboard support follows the WAI-ARIA accordion pattern: `ArrowDown`/`ArrowUp` move focus between headers (wrapping, and skipping disabled items), `Home`/`End` jump to the first/last header, `Enter`/`Space` toggle natively via the underlying `<button>`. Each header wires `aria-expanded`/`aria-controls`, and each panel gets `role="region"`/`aria-labelledby`/`aria-hidden`, plus `inert` while collapsed so focusable panel content can't be tabbed into while hidden. Height transitions use a pure-CSS `grid-template-rows` 0fr/1fr trick (no JS measuring, no new dependency). Expanded panels get an accent neon border/glow and the trailing chevron rotates 180°, matching the existing token system.
- **`Tooltip`** component — a neon-bordered popover that reveals supplemental info on hover or keyboard focus. Supports `placement` (`top`/`bottom`/`left`/`right`, responsive), `variant` (`primary`/`secondary`/`accent`, reusing Button/Card's palette), `size`, a configurable show `delay`, `disabled`, and controlled (`open`/`onOpenChange`) or uncontrolled usage. Wires `aria-describedby` onto the trigger and dismisses on Escape.
- **`FormField`** component — a generic label/helper-text/error/success wrapper for any form control, for wrapping native elements (`<textarea>`, a raw `<input>`) or custom/third-party controls that don't manage their own label wiring the way `Input`/`Select` already do. Clones its single child to inject `id`, `disabled`, `aria-invalid`, `aria-required`, and a merged `aria-describedby`; adds a `success` validation state (green, via the existing `--color-success` token) alongside `error`, which `Input`/`Select` don't have. Supports `required` (adds a `*` indicator + `aria-required`), `disabled`, and a responsive `size` controlling label/message text size.
- **`Avatar`** component — a circular profile image for user avatars, comment threads, and team rosters. Accepts `src`/`alt`, falling back to glitch-style initials (derived from `alt`, or overridden via `initials`) when there's no image or it fails to load, and to a generic operative icon (or a custom `fallbackIcon`) when no initials can be derived. Supports a glowing `status` dot (`online`/`offline`/`away`) on the bottom-right edge and a responsive `size` (`sm`/`md`/`lg`/`xl`, new `RESPONSIVE_SIZE_MAPS.avatar` entry).
- **`RadioGroup`** component — a neon-styled radio group for mutually-exclusive single-choice selection, matching `Checkbox`'s SVG dot treatment. `options` takes `{ value, label, disabled? }` pairs; `value`/`onValueChange` (controlled) or `defaultValue` (uncontrolled) manage selection, and `name` sets the underlying native `<input type="radio">` group name (auto-generated when omitted). `orientation` (`horizontal`/`vertical`, responsive) and `size` (`sm`/`md`/`lg`, responsive) control layout. Keyboard navigation follows a roving-tabindex pattern: `ArrowDown`/`ArrowRight` and `ArrowUp`/`ArrowLeft` move focus *and* selection between enabled options, wrapping at the ends and skipping disabled ones; only the selected (or first enabled) option is a Tab stop.

## [2.4.0] - 2026-07-10

### Added

- **`.github/workflows/ci.yml`** — the repo's first PR-gating CI. `validate` job mirrors the already-documented `npm run lint && npm run type-check && npm test -- --project=unit` gate from `CLAUDE.md`; `bundle-size` job (needs: `validate`) builds the library and runs the new `npm run size` check. Triggers on `pull_request` and `push: master` — the push trigger matters because `master` has zero required status checks today (confirmed via `gh api .../branches/master/protection` → 404), so it's the only thing validating a direct push.
- **Bundle-size regression guard** (`size-limit` + `@size-limit/esbuild` + `@size-limit/file`, `npm run size`) — three checks: a single-component import (`{ Button }` from `dist/index.es.js`, guards specifically against a tree-shaking regression), the full library, and the CSS stylesheet. Thresholds set with ~40% headroom over measured gzip sizes.
- **`engines` field in `package.json`** (`"node": ">=20"`) — matches the Node version both CI workflows already pinned; permissive lower bound since nothing in the build actually requires an upper bound.
- **Runtime dev warnings for silent-wrong states that TypeScript can't catch** — `Steps` now warns (once per distinct case) when `current` is out of range, calling out the classic 1-based-indexing mistake specifically when `current === items.length`; `LinearProgress` and `CircularProgress` now warn when `progress` is outside 0-100, since both previously rendered visibly broken output (an overflowing bar / skewed arc) with no signal why. Shares a new `warnOnce` helper (`src/utils/devWarn.ts`) with the existing styles.css-missing check in `src/index.ts`, deduped by a stable key so a misconfigured component re-rendering doesn't spam the console.
- **`public/component-manifest.json`** — a generated single source of truth for the library's component/hook/context inventory, extracted from TypeScript prop types + JSDoc via `react-docgen-typescript`. `npm run docs:generate` (new script, `scripts/generate-manifest.js`) regenerates it plus the component table/list block inside `CLAUDE.md`, `AGENT.md`, `README.md`, `public/llms.txt`, and `bin/usage-content.js` — the five places that previously had to be hand-synced and had already drifted (see Fixed, below). Hand-written prose in those files is untouched; only the marked block is replaced, using the same `<!-- cyberui-2045:...:start/end -->` pattern `bin/init.js` already used for consumer-file injection (factored into a shared `bin/markers.js` helper). `SegmentedProgress`'s discriminated-union props need a hand-written override in the script (`react-docgen-typescript` flattens/garbles discriminated unions); hooks are hand-authored too, since they aren't components with a props interface. Wired into `/new-component` (Step 6) and `/release` (Step 2) so new components and every release regenerate these docs automatically instead of by hand.
- **`npx cyberui-2045 init --agents`** — new target writing the usage guide to `AGENTS.md`, the open cross-tool standard (read by Codex, Windsurf, Amp, and others). `--all` now covers four targets instead of three.
- **`dist/component-manifest.json` shipped in the npm package** — added to `package.json`'s `"files"`, so it lands in `node_modules/cyberui-2045/dist/component-manifest.json` on install, not just on the docs site.

### Fixed

- **Tree-shaking was completely broken** — confirmed empirically (a synthetic bundle importing only `Button` pulled in all 21 components, 86.65 KB minified instead of a few KB) before assuming any bundle work was needed. Root cause: `src/index.ts`'s styles.css-missing check runs unconditionally at module top level, and since `package.json`'s `sideEffects` array only excludes `*.css` (not `dist/index.es.js` itself), any bundler doing conservative tree-shaking had to treat the *entire* single merged output file as side-effecting, and couldn't safely drop the other 20 unused components bundled alongside it. Fixed by adding `rollupOptions.output.preserveModules: true` for the ES build in `vite.config.ts` (UMD is unaffected — it can't be split, since it must stay one self-contained file for direct `<script>` usage) — Rollup now emits one file per source module (`dist/components/Button.js`, etc., mirroring the existing `dist/components/*.d.ts` structure) instead of one merged blob, so the side-effecting check no longer poisons the other components' tree-shakeability. Re-verified after the fix: same synthetic Button-only bundle dropped to 30.49 KB (or 10.15 KB gzip, per the new size-limit check) with zero other component code present. `dist/index.es.js` itself is now a ~2.9 KB re-export barrel instead of a 196 KB merged bundle.
- **`deploy-demo.yml`/`storybook.yml` package manager mismatch** — both ran `yarn install` despite the repo's lockfile being `package-lock.json` (npm), with no `yarn.lock` anywhere. Since there's no yarn.lock, `yarn install` silently ignored the lockfile and resolved its own dependency graph from `package.json`'s semver ranges — meaning production/Storybook deploys were not built from the exact versions the repo has locked. Both now use `npm ci`.
- **Component table ordering drift** — `CLAUDE.md`/`AGENT.md` listed the Feedback category as `Notification, Badge, Skeleton` while `README.md`/`public/llms.txt`/`bin/usage-content.js` listed `Badge, Notification, Skeleton` — a second drift found while building the generator above, on top of the `llms.txt` one already fixed. All 5 files now derive their order from `src/components/index.ts`'s export order, so this can't recur.
- **`public/llms.txt`** — "Key Components" list hadn't been updated since the file was first added and only named 5 of the library's 21 components. Now lists all components by category plus hooks/context, matching `AGENT.md` and `README.md`.
- **`package-lock.json` drift** — the lockfile's own version field had been stuck at `1.4.0` since 2026-04-07; every release since only bumped `package.json`, so the lockfile silently drifted for 4 releases and would re-sync (with a noisy diff) on every fresh clone + install. Re-synced to `2.3.1` and added `npm install` + a lockfile diff check to the `/release` checklist so it can't drift again.
- **`ModalProps` JSDoc gap** — 15 props (`title`, `children`, `footer`, `onCancel`, `onConfirm`, `cancelText`, `confirmText`, `confirmLoading`, `showCancel`, `showConfirm`, `closeOnOverlayClick`, `closeOnEscape`, `animation`, `className`, `overlayClassName`, `showCloseButton`) had no per-prop documentation, unlike every other component's props interface. Added JSDoc with `@default` tags matching the component's actual defaults, so editor hover/autocomplete and the generated `.d.ts` now describe them.
- **Stale version fallbacks** — `bin/init.js`'s fallback version (used only if `package.json` can't be read) and `bin/usage-content.js`'s default parameter were still `1.3.2` and `2.2.0` respectively, several releases behind. Bumped both to `2.3.1` and added them to the `/release` checklist so future bumps don't miss them.

### Changed

- **`bin/usage-content.js`'s Component Reference table now points at local `.d.ts` files instead of production Storybook URLs.** Storybook's docs pages are a client-side-rendered SPA, so a raw fetch mostly returns an empty HTML shell — low value for an agent, and many coding agents lack web access at all anyway. Since the package already ships per-component type declarations separately (`dist/components/<Name>.d.ts`, confirmed by inspecting the actual build output), each row now points there instead — local, reliable, and scoped to just that component. README.md keeps its Storybook links, since those serve human readers browsing docs, not agents.
- **Generator now escapes backticks when writing into `bin/usage-content.js`** — its content sits inside a JS template literal, so a literal backtick in generated content (e.g. `` `dist/components/Button.d.ts` ``) would otherwise break out of the string. Fixed generally in `updateDocFile()` rather than per-caller, so future generated content with backticks can't reintroduce this.
- **Trimmed the injected "Critical API notes" section** in `bin/usage-content.js` (and therefore in every `CLAUDE.md`/`.cursorrules`/`copilot-instructions.md`/`AGENTS.md` this gets written into) from ~90 lines of per-component gotchas down to ~10. That content — every one of the per-component notes — turned out to already be verbatim-duplicated in each component's own JSDoc, which ships in `dist/index.d.ts` and reaches a TypeScript-aware agent for free via hover, independent of whether the mistake would also trigger a compile error. Kept only the facts that don't belong to any single component's own types (the `Button`/`Badge` variant-set mix-up) plus a pointer to the newly-shipped `component-manifest.json`. This block gets loaded into context on every session that reads the injected config file, whether or not that session touches CyberUI at all, so cutting redundant content there is a direct, recurring token savings for every consumer.

## [2.3.1] - 2026-05-19

### Fixed

- **`displayName` on all components** — added `ComponentName.displayName = "CyberUI.ComponentName"` to 19 components that were missing it (`Badge`, `Button`, `Card`, `Carousel`, `Checkbox`, `CircularProgress`, `Divider`, `GradientText`, `Input`, `LinearProgress`, `Notification`, `SectionTitle`, `SegmentedProgress`, `Select`, `Skeleton`, `Steps`, `TabNavigation`, `Timeline`, `Toggle`). Only `Modal` and `Image` had it set previously. React DevTools now shows clean `CyberUI.*` labels for every component.

## [2.3.0] - 2026-04-08

### Added

- **`SegmentedProgress` `variant="block"`** — linear discrete-block bar (▮▮▮▯▯) as an alternative to the existing radial gauge. New `segments` prop (default 10) controls the number of blocks. `variant="radial"` remains the default; all existing usage is unchanged. Props typed via discriminated union so `children` is radial-only and `segments` is block-only.

### Fixed

- **Badge font size** — variant classes were hardcoding `text-base` on every variant, overriding the `size` prop's text sizing. Removed the hardcoded value; `sm` → `text-xs`, `md` → `text-sm`, `lg` → `text-base` now work correctly.
- **Card content text color** — card wrapper had no text color set, leaving children text invisible on dark backgrounds. Added `text-primary` to all three variants (`default`, `accent`, `small`).
- **Button hover scale** — `hover:scale-105` caused buttons to visually expand on hover, which looks jarring in tight layouts. Replaced with `hover:brightness-110` on primary; removed scale on secondary/danger/ghost. `active:scale-95` (press-down feel) kept on all enabled variants.

### Changed

- **`SegmentedProgress` stories** — rewritten to use the `size` prop (previously used raw `className` for sizing) and to cover both `radial` and `block` variants with full size/segment matrices and an `AllVariants` render story.
- **`Modal` JSDoc** — `ModalAnimationConfig` and `ModalCallbacks` now include clear descriptions and inline usage examples explaining that callbacks are flat props while animation config is a nested `animation={}` object.

### Docs

- **`AGENT.md`** — added missing `LinearProgress` and `SegmentedProgress` rows to the component table; fixed `Badge` variants (were listed as `default/success/warning/danger`, now correctly `primary/secondary/accent/success/error/warning`); documented `SegmentedProgress` block variant.
- **`bin/usage-content.js`** — updated `SegmentedProgress` API note to document both `radial` and `block` variants.
- **`CLAUDE.md`** — bumped component inventory to v2.2.0; added rules: update stories/tests when modifying a component, and update `AGENT.md` + `bin/usage-content.js` when changing public API.

## [2.2.0] - 2026-04-07

### Added

- **`useAnimatedProgress` exported** — was missing from the public API. `useAnimatedProgress({ min?, max?, speed? })` returns an oscillating number useful for pulse/loading animations.
- **Select `onValueChange` prop** — convenience callback `(value: string) => void` matching the Toggle/Checkbox pattern. Standard `onChange` (raw event) still works for backwards compatibility.

### Fixed

- **`bin/usage-content.js` rewritten** — all component APIs now accurate: correct prop names (`progress` not `value` for progress components, `children` not `label` for Badge, `string[]` for TabNavigation tabs), correct Button variants (no `accent`), correct `useCyberNotifications` API (`showNotification(type, title, msg)`), correct `useAnimatedProgress` signature.
- **`dist/index.d.ts` JSDoc** — hook API descriptions corrected.

## [2.1.1] - 2026-04-07

### Added

- **Usage guide in `dist/index.d.ts`** — JSDoc on the `version` export is emitted into the published type declarations. AI agents read this when introspecting types, surfacing the correct import pattern, full component list, and `npx cyberui-2045 init` prompt automatically — no README required.

### Changed

- **npm description** updated to "The AI-first cyberpunk React UI library — built-in coding assistant context for Claude, Cursor, and Copilot out of the box."
- **npm keywords** expanded with `ai-friendly`, `claude`, `cursor`, `copilot`, `design-system`, `component-library`.

## [2.1.0] - 2026-04-07

### Added

- **Checkbox `onCheckedChange` prop** — convenience callback `(checked: boolean) => void` that mirrors Toggle's `onChange` API. The existing `onChange` (raw React event) is kept for backwards compatibility; `onCheckedChange` is now the recommended way to handle controlled checkboxes.
- **Card HTML attributes passthrough** — `CardProps` now extends `React.HTMLAttributes<HTMLDivElement>`, so `onClick`, `onMouseEnter`, `data-*`, `aria-*`, and all other div attributes are fully typed and forwarded.
- **Modal `variant="danger"`** — red pulsing glow border, red title text, red dividers, and a danger-styled confirm button for destructive confirmation dialogs.

## [2.0.4] - 2026-04-07

### Added

- **postinstall tip** — after `npm install`, prints a two-line message pointing to `npx cyberui-2045 init` and the docs. Only shown in interactive terminals (TTY), silent in CI. Ensures both humans and AI agents discover the init command at the right moment.

## [2.0.3] - 2026-04-07

### Fixed

- **CLI bin warning** — removed `./` prefix from bin path (`"./bin/init.js"` → `"bin/init.js"`). npm normalizes the prefix away and emits a cosmetic "was invalid and removed" warning; the CLI worked in 2.0.x but the warning was misleading. Now publishes cleanly with zero warnings.

## [2.0.2] - 2026-04-07

### Fixed

- **CLI bin registration** — switched bin field to string format (`"bin": "./bin/init.js"`) to avoid npm normalizer stripping the `./` prefix and silently removing the entry. `npx cyberui-2045 init` now works correctly.

## [2.0.1] - 2026-04-07

### Fixed

- **CLI bin path** — corrected `bin/init.js` to `./bin/init.js` so `npx cyberui-2045 init` resolves correctly after install

## [2.0.0] - 2026-04-07

### Breaking Changes

- **Runtime dependencies added** — `clsx` and `tailwind-merge` are now required runtime dependencies (previously zero-dep). Run `npm install` to pick them up automatically.
- **CSS layer isolation** — All CyberUI styles are now wrapped in `@layer cyberui`. If you had unlayered overrides targeting CyberUI internals, they will continue to win (this is the intended behaviour), but `!important` workarounds may no longer be needed.
- **Internal demo tab exports removed** — `HomeTab`, `InteractiveTab`, `ElementsTab`, and `FeedbackTab` are no longer exported from the package. These were never part of the public API.

### Added

- **`npx cyberui-2045 init` CLI** — zero-install setup for AI coding assistants. Writes a concise CyberUI usage guide into `CLAUDE.md`, `.cursorrules`, or `.github/copilot-instructions.md`. Supports `--claude`, `--cursor`, `--copilot`, `--all`, and `--dry-run` flags. Idempotent — safe to re-run after upgrades.
- **`cn()` utility exported** — `import { cn } from 'cyberui-2045'` gives consumers the same clsx + tailwind-merge helper used internally.

### Changed

- **All 21 components** now use `cn()` internally for className composition — `className` prop overrides are resolved consistently via tailwind-merge (last class wins on conflict).
- **Animation keyframes** — hardcoded RGB values replaced with CSS token references (`var(--color-primary)` etc.), so custom token overrides now also affect animations.

## [1.4.0] - 2025-12-05

### Added

- **Checkbox Component** - Cyberpunk-styled checkbox with neon glow effects, responsive sizing (sm/md/lg), and custom SVG icons
- **Divider Component** - Flexible divider with gradient, solid, and dashed variants
- **GradientText Component** - Text component with primary, secondary, and accent gradient options
- **SectionTitle Component** - Standardized section title with decorative gradient line and responsive sizing
- **Steps Component** - Multi-step progress indicator with responsive layout (vertical/horizontal), animated underlines, and triangle indicators
- **Timeline Component** - Vertical event timeline with status indicators and responsive sizing

### Enhanced

- **Button Component** - Refined focus ring to be thinner and semi-transparent for better accessibility
- **Modal Component** - Improved footer layout to prevent "ESC to abort" text overlap on mobile devices
- **Demo Application** - Reorganized demo tabs into a dedicated `src/demo` directory for better structure

## [1.3.3] - 2025-12-04

### Added

- **AGENT.md** - Comprehensive guide for AI coding agents included in the NPM package
- **llms.txt** - Discoverability manifest for AI search engines

### Enhanced

- **Documentation** - Added rich JSDoc examples (`@example`) to core components and precise params/returns to hooks for better AI context

## [1.3.2] - 2025-09-16

### Fixed

- Restored missing CSS and full type declarations (1.3.1 packaging issue)

### Changed

- Simplified Storybook title handling

### Internal

- Added sourcemaps
- Clarified React peer dependency configuration
- Excluded story/test declaration files from published package

## [1.3.1] - 2025-09-12

### Added

- **TabNavigation Component** - Responsive design (RWD) support with dropdown mode for mobile

### Enhanced

- **useCyberScrollbar Hook** - Improved performance and event handling
- **TabNavigation Component** - More flexible API accepting custom tab names

### Fixed

- **TabNavigation Component** - Type restrictions for real-world usage
- **Storybook** - Documentation display issues for TabNavigation

### Deprecated

- **Tab Type Export** - Use custom string arrays instead. Will be removed in v2.0.0.

## [1.3.0] - 2025-08-16

### Added

- **Modal Component** - Cyberpunk-themed modal with CRT power-on animation and RGB borders
- **Notification System** - Complete provider/hook pattern with `CyberNotificationProvider` and `useCyberNotifications`
- **useCyberScrollbar Hook** - Velocity-responsive cyberpunk scrollbar with direction-aware arrows
- **Arrow Component** - Directional indicators for carousel navigation

### Enhanced

- **InteractiveTab** - 6 interactive cyberpunk modals with rich content and notification integration
- **Image Component** - Portal rendering for true fullscreen preview mode
- **Carousel Component** - Improved objectFit implementation with arrow indicators
- **Demo Application** - Integrated cyberpunk scrollbar throughout
- **Documentation** - Complete Storybook API reference for notification system

### Fixed

- **Image Component** - Resolved ESC key freeze issue in preview mode

## [1.2.0] - 2025-08-12

### Added

- **Image Component**: Click-to-expand preview with cyberpunk effects

  - Full-screen preview mode with animated overlay
  - Fallback image support for error handling
  - Loading states with customizable placeholders
  - Cyberpunk visual effects (grid background, scanning lines, corner brackets)
  - Responsive sizing (sm, md, lg) with clear size differentiation
  - Accessibility features (ARIA attributes, keyboard navigation)
  - Lazy loading and eager loading options
  - Smooth animations and transitions
  - Perfect Storybook integration with contained preview mode

- **Skeleton Component**: Loading placeholder component

  - Multiple variants (text, circular, rectangular, button)
  - Customizable dimensions and animation
  - Responsive sizing support
  - Cyberpunk-themed styling with gradient animations

- **Select Component**: Dropdown select component

  - Multiple variants (primary, secondary, danger)
  - Form integration with labels and validation states
  - Responsive design with proper focus states
  - Accessible with keyboard navigation

- **Toggle Component**: Switch/toggle component

  - Multiple variants with cyberpunk styling
  - Form integration and controlled/uncontrolled modes
  - Accessible with proper ARIA attributes
  - Smooth animations and hover effects

- **LinearProgress Component**: Progress bar component
  - Determinate and indeterminate modes
  - Customizable colors and sizing
  - Smooth animations and cyberpunk styling
  - Responsive design

### Documentation

- **Design Tokens Documentation**: Comprehensive design system guide in Storybook
  - Color palette documentation
  - Typography system
  - Spacing and sizing guidelines
  - Component design patterns

### Enhanced

- **ElementsTab**: Updated showcase with new components

  - Added Image Gallery section with demo images
  - Enhanced form controls section with Select and Toggle
  - Improved layout and organization

- **Responsive Utilities**: Extended responsive system
  - Added new size mappings for components
  - Enhanced responsive value support

### Infrastructure

- Added demo images for Image component showcase
- Updated roadmap with development progress
- Enhanced Storybook configuration for better component testing
- Improved build system and type definitions

## [1.1.0] - 2025-08-11

### Added

- **Card Component**: Container component with cyberpunk styling
- **Badge Component**: Status indicator with multiple variants
- **Input Component**: Form input with validation states

## [1.0.0] - 2025-08-05

### Added

- Initial release of CyberUI 2045
- **Button Component**: 4 variants (primary, secondary, danger, ghost), 3 sizes, enhanced disabled states
- **CircularProgress Component**: Customizable progress indicator with neon styling
- **SegmentedProgress Component**: Multi-segment progress bar
- **Notification Component**: Toast-style notifications with different types
- **TabNavigation Component**: Cyberpunk-themed tab navigation
- Full TypeScript support with exported type definitions
- Comprehensive Storybook documentation
- Cyberpunk theme with neon colors and futuristic aesthetics
- Tailwind CSS integration with custom color palette
- Demo application showcasing all components
- GitHub Actions for automated Storybook deployment

### Features

- 🎨 Cyberpunk-themed UI components
- 📱 Responsive design
- ⚡ React 19 support
- 🎯 TypeScript first
- 📚 Comprehensive Storybook documentation
- 🚀 Modern build system with Vite
- 🎨 Tailwind CSS with custom theme
- ♿ Accessibility-focused design

### Technical Details

- Built with React 19 and TypeScript
- Styled with Tailwind CSS v4
- Bundled with Vite
- Type definitions included
- ESM and UMD module formats
- CSS imported separately for better tree-shaking
