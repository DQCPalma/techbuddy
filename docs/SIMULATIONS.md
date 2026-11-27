# Training simulations ("Treino Prático")

The training simulations are the heart of TechBuddy. A learner (usually an older adult) practises a real task inside a **faithful copy of the real app**, with their own name. Whatever they learn here, they must be able to repeat on a real PC without surprises.

Reference implementation: **Windows 11 File Explorer**
- surface: `components/techbuddy/sim/surfaces/explorer.tsx`
- scenarios: `lib/sim/data/explorer.ts`
- e2e test: `scripts/sim-e2e/explorer.test.mjs`

Read all three before building another app.

## The rules

1. **Copy the real app, never invent UI.** No buttons, panels or shortcuts that don't exist in the real app. If a real task needs a right-click menu, the simulation has that right-click menu, with the same entries in the same order. Example: to rename a file you right-click it and pick "Mudar o nome". There is no rename button on a toolbar.
2. **Same gestures as in real life.** Left click, double click, right click, drag, typing, Enter, keyboard shortcuts: whatever the real app needs. The engine checks the gesture and explains the difference ("Aqui é com o **botão direito** do rato").
3. **Real pt-PT labels.** Use the exact strings of the Portuguese (Portugal) version: "Mudar o nome", "Transferências", "Ambiente de Trabalho", "Ficheiro", "Base", "Guardar como"... Never pt-BR ("Renomear", "Downloads", "Arquivo", "Salvar"). When unsure, check the official help pages in pt-PT (`support.microsoft.com/pt-pt/...`, `support.google.com/...?hl=pt`), which quote the UI strings, and note the source in a code comment.
4. **Real look.** Same layout, proportions, colours, icons and fonts as the real app (default light theme, current version). Use the official logos (`<AppLogo app="word" />`). Simulations are always light theme, even when the site is in dark mode, because that is what the learner's PC shows by default.
5. **Target versions:** Windows 11 (25H2/26H2), Microsoft 365 desktop apps (Word, Excel) current, the **new Outlook** for Windows, current Google Chrome, and web apps (Facebook, Instagram, Google Keep, Spotify web, ChatGPT, Gemini, Copilot) as they look on a desktop browser **inside a Chrome window** (`BrowserWindow`).
6. **Nothing highlighted by default.** The orange ring only appears when the learner clicks "Preciso de ajuda" or makes two mistakes. Instructions must therefore say *where* and *what it looks like*.
7. **Everything else should feel alive.** Hover states, selection, menus that open and close, tooltips: the app should react like the real one. But changes that would break the scenario (deleting, navigating away, sending) only happen when the engine accepts the action (see below).

## How the engine works

A scenario (`SimScenario` in `lib/sim/types.ts`) is a list of steps. Each step names a `target` (an id the surface reports), an `action` and, depending on the action, `expectText`, `key` or `dropTarget`.

| action | how the surface reports it | step fields |
|---|---|---|
| `click` | `onClick` → `sim.attempt(id, 'click')` (report only `e.detail === 1`) | |
| `dblclick` | `onDoubleClick` → `sim.attempt(id, 'dblclick')` | |
| `rightclick` | `onContextMenu` (call `preventDefault`) → `sim.attempt(id, 'rightclick')` | |
| `type` | `onChange` → `sim.attempt(id, 'type', value)` | `expectText` (loose, accent-insensitive "contains") |
| `key` | `onKeyDown` → `sim.attempt(id, 'key', keyCombo(e))` | `key`: `'Enter'`, `'F2'`, `'Ctrl+C'`, `'Ctrl+Shift+N'`... |
| `drag` | HTML5 `onDrop` on the target → `sim.attempt(srcId, 'drag', dropTargetId)` | `dropTarget` |

`sim.attempt` returns `true` when the surface should perform the effect: either the action completes the current step, or it repeats an earlier step (e.g. re-opening a menu the learner closed). Pattern:

```tsx
const sim = useSim();
<button
  onClick={() => sim.attempt('cmd:delete', 'click') && remove(selected)}
  className={cn('...', sim.isActive('cmd:delete') && HIGHLIGHT)}
/>
```

- Wrong element or wrong gesture: the engine shows a nudge and counts a mistake. You don't need to handle it.
- Typing and key presses on the wrong place stay silent (no per-keystroke spam).
- A double click sends two clicks first: the engine waits before calling them wrong. Report single clicks only when `e.detail === 1`.
- Shortcuts that work anywhere in the app use the target `'window'`: put `onKeyDown` on the surface root (`tabIndex={-1}`).

### Target id vocabulary

Keep ids readable; scenario authors use them.

| prefix | meaning | example |
|---|---|---|
| `item:` | a file, email, note, post, cell... | `item:img_praia`, `item:cell:B3` |
| `ctx:` | entry of a right-click menu (`ContextMenu`, `idPrefix` default) | `ctx:rename`, `ctx:new/folder` |
| `cmd:` | command bar / toolbar button | `cmd:delete` |
| `ribbon:` | Office ribbon tab or command | `ribbon:tab:insert`, `ribbon:bold` |
| `menu:` | entry of an app menu (Ficheiro, ⋮...) | `menu:file/save-as` |
| `nav:` | navigation (side panes, back) | `nav:documents`, `nav:back` |
| `field:` | a text box | `field:to`, `field:subject`, `field:rename` |
| `btn:` | any other button, named by its real label | `btn:send` |
| `dialog:` | buttons/fields inside a dialog | `dialog:save`, `dialog:filename` |
| `browser:` | Chrome frame (see `BrowserWindow`) | `browser:back`, `browser:star` |
| `win:` | window caption buttons | `win:close` |
| `window` | keyboard shortcut anywhere | |
| `background` | right-click on an empty area | |

## Shared building blocks (`components/techbuddy/sim/ui/`)

- `WinWindow`: Windows 11 window frame with real caption buttons. Custom title bar content via `titleBar`.
- `BrowserWindow`: Google Chrome window (tabs, toolbar, omnibox, ★, profile, ⋮). Web apps render inside it.
- `ContextMenu`: Windows 11 right-click menu: icon row (Cortar, Copiar, Mudar o nome, Partilhar, Eliminar) with tooltips, items with icons, shortcuts and submenus. `menuPositionFromEvent` positions it at the pointer. Office apps have a different right-click menu style: build it in your app folder, reusing the logic.
- `file-icons.tsx`: Windows file and folder icons, type labels in pt-PT.
- `HIGHLIGHT`: classes for the help ring.
- `AppLogo` (`components/techbuddy/app-logo.tsx`): official logos.

These files and the engine (`sim-player.tsx`, `sim-context.tsx`, `lib/sim/types.ts`) are shared. **Don't change them in an app branch.** If you need an engine feature, write down what and why in your report. You may add new shared helpers as new files.

Big apps can live in a folder: `surfaces/word/index.tsx`, `surfaces/word/ribbon.tsx`... Export the surface from the file the registry imports.

## Writing scenarios

- 10 scenarios per app, from difficulty 1 (one or two steps, very common task) to 3 (several steps, combines skills). Pick the tasks an older adult actually needs.
- `instruction`: one action, in simple pt-PT, using "tu". Say which mouse button, where on the screen, and what the thing looks like ("o ícone do caixote do lixo, no topo do menu"). Bold the label they must find.
- `hint`: more help for when they're stuck: where exactly, what to look for.
- `success`: what just happened and why it matters, in one sentence.
- The flow must be the real one, step by step. If the real app opens a dialog, the scenario goes through the dialog.
- `help`: 1–3 official links explaining the same task:
  - Articles: official help in pt-PT (Microsoft: `support.microsoft.com/pt-pt/...`; Google: `support.google.com/<product>/answer/<id>?hl=pt`; Meta: `pt-pt.facebook.com/help/...`; Spotify: `support.spotify.com/pt/...`). Check every URL with curl and make sure the `<title>` is the right page in Portuguese.
  - Videos: YouTube only from the **official** channel of the product (Microsoft, Microsoft Portugal, Google, Google Portugal, Meta...). Check with `https://www.youtube.com/oembed?url=<video-url>&format=json` that the video exists and `author_name` is that official channel. Prefer Portuguese. If the video isn't in pt-PT, say so in the label, e.g. "(vídeo em inglês)".
  - No link is better than a dubious one.

## Testing

Every scenario must be completed by an automated e2e test with real gestures (`scripts/sim-e2e/`). Copy `explorer.test.mjs`. It uses headless Chrome over CDP, with no dependencies.

```bash
npm run dev                         # or another port: npx next dev -p 3101
node scripts/sim-e2e/<app>.test.mjs http://localhost:3101 ./.sim-e2e/<app>
```

Then look at screenshots of your surface side by side with screenshots of the real app (search for recent ones) and fix what differs. `npm run check` must pass.
