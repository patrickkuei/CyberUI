# Case study: a component library for AI agents, and where it stopped helping

_December 2026. CyberUI version tested: 2.8.0._

I built CyberUI, a cyberpunk React library with 33 components, and then designed it for a second kind of user: the AI agent that writes the app. Then I had that idea tested. Agents given CyberUI did not build a better app than agents given another library, or no library at all.

## What I designed for agents

- **A guide in the agent's own format.** `npx cyberui-2045 init` writes a usage guide for Claude Code, Gemini CLI, Cursor, GitHub Copilot, or any tool that reads `AGENTS.md`. [How each tool loads it](./agent-instruction-files.md) decided the layout.
- **One source for the docs.** A script reads the TypeScript source and generates the component manifest and the component lists in the README, `AGENT.md` and `llms.txt`.
- **An API that holds still.** CI compares every change with the last release and fails if an export, a prop or a colour token breaks.
- **Templates.** Two complete apps that an agent can copy with one command.

## The test

Nine fresh AI agents each built the same page: an operations console for 48 warehouse robots, with a live feed, alerts, approvals and a pause button. Three had CyberUI and its guide, three had Mantine, and three had only Tailwind CSS. Everything else was the same: model, request, data feed and checks. Three AI judges then scored a text version of each app without being told which group it came from.

The pass marks and the fallback plans were written down before the first run. CyberUI would clearly win only if all three held:

1. Its hidden test score was at least 8 percentage points above both others. If all scores were within 3 points, its agents had to write at least 25% less code than both others, with no more failing checks than Mantine.
2. It had no more accessibility violations than Mantine.
3. Its blind score was not below Mantine's.

## The result

| Three runs each | CyberUI | Mantine | No library |
|---|---|---|---|
| Hidden tests passed (of 36) | 36, 36, 36 | 36, 36, 36 | 36, 36, 36 |
| Blind score, mean (1 to 10) | 6.6 | 7.5 | 7.5 |
| Blind score, each run | 7.0, 6.5, 6.4 | 8.4, 8.1, 6.0 | 8.1, 8.0, 6.3 |
| Accessibility violations (axe), total | 0 | 6 | 0 |
| Failed project checks while building, total | 2 | 3 | 0 |
| TypeScript lines, mean | 1,421 | 1,454 | 1,517 |
| CSS lines, mean | 241 | 54 | 34 |
| Tokens used, mean | 260k | 253k | 189k |

All 6 violations come from the header of Mantine's own dialog.

CyberUI met the second mark and missed the other two. Its agents wrote 2% to 6% less TypeScript, but the most code once CSS is counted, and used about 37% more tokens than agents with no library.

One thing did hold. No CyberUI run used a raw Tailwind palette colour. One Mantine run used 92 and one no-library run used 115.

## Would an agent pick it?

Eight more agents were asked what they would install for a dashboard. None chose CyberUI.

- Four had a plain request. All chose shadcn/ui with Tailwind.
- Two were asked for a neon look and could not search. Both chose to write their own styling.
- Two were asked for a neon look and could search. They chose The Gridcn and @mdrbx/nerv-ui. CyberUI came up in one search, 12th of 18 results, and was not opened.

## The fallback

The first fallback was a checking tool for apps built with any library. Its pass mark was set before the prototype ran: at least 5 kinds of real defects that existing tools miss, in at least 3 of the 9 apps, with at most 20% false alarms. The prototype found one certain defect in one app. I stopped there.

The second fallback was to keep CyberUI as a maintained portfolio project. That is what it is now, with no new components planned.

## What the agents found

The most useful result was the list of places where agents had to work around CyberUI. All three hit the first three.

- `Modal` let keyboard focus walk out into the page behind it.
- `Toggle` had no visible focus ring.
- `Table` could not mark a sorted column or a selected row. Two agents wrote their own table instead.
- `FormField` removed `aria-required` from the field inside it. Two agents hit this.

These are fixed, along with older issues, in [#136](https://github.com/patrickkuei/CyberUI/pull/136), [#137](https://github.com/patrickkuei/CyberUI/pull/137), [#138](https://github.com/patrickkuei/CyberUI/pull/138), [#139](https://github.com/patrickkuei/CyberUI/pull/139) and [#140](https://github.com/patrickkuei/CyberUI/pull/140), all part of 2.9.0. Two are still open: `Card` text is pink by default, and the stylesheet can override an app's responsive classes when it loads after the app's own CSS.

## Limits

- **Small sample.** Three runs each, one model, one request. The blind means differ by 0.9 points, while runs in the same group differ by up to 2.4.
- **Looks were not tested.** The neon look is CyberUI's most distinctive feature, so this says nothing about it. I looked at the nine pages myself afterwards. I saw no big difference: CyberUI's neon colours stood out more, and the pages without a library had softer contrast.
- **The task was too easy to separate the groups.** Every run passed every hidden test. A weaker model might need a library more.
- **Mantine stood in for shadcn/ui,** the agents' usual choice, because its site could not be reached from the test environment.
- **Not fully blind.** The building agents could see some background about the project, which would more likely favour CyberUI. Judges did not see the group names, but the `> ESC to abort` text in CyberUI's `Modal` may have given it away.
- **The setup had faults.** Four mistakes in the hidden tests were fixed for all nine apps, which meant dropping one test, and the tests were run again. The starting project also loaded CyberUI's stylesheet after the app's CSS, which explains part of its extra CSS.
- **AI on every side.** Claude planned and ran the test and drafted this page, and the builders and judges were AI agents too. I chose the direction. No human operator scored the apps.

## What I take from it

- For this model and this page, a component library was not what made the app work. Agents reached the same test score without one.
- Docs for agents did not make up for gaps in the components. The agents had the guide and still had to work around a missing focus trap.
- Being ready for agents is not the same as being found by them.
- Setting the pass marks first made it easier to stop.
