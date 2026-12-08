# Lab 12 — Post Explorer (`lab12-explorer`)

A Vite + React application for **CS-301L: Full Stack Web Development (Lab 12)** demonstrating component state, immutable updates, reusable CSS Module UI components, custom data-fetching hooks (`useFetch` with `AbortController`), child properties (`Children.toArray`, `Children.map`, `cloneElement`), and `GET` / `POST` / `DELETE` requests against the JSONPlaceholder API.

## How to Run

```bash
npm install
cp .env.example .env      # Windows PowerShell: Copy-Item .env.example .env
npm run dev               # Starts local dev server at http://localhost:5173
```

Additional scripts:

- `npm run build` — Creates the production bundle in `dist/`
- `npm run preview` — Previews the production build locally
- `npm run lint` — Runs `oxlint` checks across the codebase

The external API base URL is configured via `VITE_API_URL` in `.env` (see `.env.example`) and read in `src/config.js`.

## Project Structure & Component Tree

```text
lab12-explorer/
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── README.md
├── screenshots/
└── src/
    ├── main.jsx
    ├── index.css
    ├── config.js
    ├── App.jsx
    ├── hooks/
    │   └── useFetch.js
    └── components/
        ├── PostsPage.jsx
        ├── NewPostForm.jsx
        ├── PostComments.jsx
        ├── TaskManager.jsx
        ├── UsersSection.jsx
        ├── UserCard.jsx
        ├── UiShowcase.jsx
        └── ui/
            ├── Accordion.jsx
            ├── AccordionItem.jsx
            ├── Button.jsx
            ├── ButtonGroup.jsx
            ├── Card.jsx
            ├── ErrorMessage.jsx
            ├── SearchInput.jsx
            └── Spinner.jsx
```

### Component Tree

```text
App
├── PostsPage
│   ├── NewPostForm
│   │   └── Card -> SearchInput, ErrorMessage, Button
│   └── Card
│       ├── SearchInput
│       ├── Spinner / ErrorMessage
│       ├── Accordion
│       │   └── AccordionItem -> Button (Delete), ErrorMessage, PostComments (Spinner / ErrorMessage)
│       └── ButtonGroup -> Button (Previous), Button (Next)
├── TaskManager
│   └── Card
│       ├── SearchInput, Button (Add)
│       ├── ButtonGroup -> Button (All, Active, Done)
│       ├── Button (Delete per task)
│       └── footer: Button (Clear completed)
├── UsersSection
│   ├── Spinner / ErrorMessage
│   └── UserCard -> Card (with coordinates footer)
└── UiShowcase
    ├── Card -> Button (primary, secondary, danger; sm, md)
    └── Card -> Spinner, ErrorMessage
```

## Reusable UI Components Props Table (`src/components/ui/`)

| Component | Prop | Type | Default Value | Purpose |
| --- | --- | --- | --- | --- |
| `Button` | `variant` | `'primary' \| 'secondary' \| 'danger'` | `'primary'` | Controls visual color style of the button |
| `Button` | `size` | `'sm' \| 'md'` | `'md'` | Controls padding and font size of the button |
| `Button` | `children` | `ReactNode` | — | Button label or inner content |
| `Button` | `className` | `string` | `''` | Optional extra CSS class merged with module classes |
| `Button` | `...rest` | `object` | `{}` | Forwards native attributes (`onClick`, `disabled`, `type`, `aria-*`) to `<button>` |
| `Card` | `title` | `string` | `undefined` | Optional heading rendered in the card header |
| `Card` | `children` | `ReactNode` | — | Main body content of the card |
| `Card` | `footer` | `ReactNode` | `undefined` | Optional JSX slot rendered in the card footer only when provided |
| `Spinner` | `label` | `string` | `'Loading...'` | Accessible status text displayed next to the CSS spinner circle |
| `ErrorMessage` | `message` | `string` | — | Error text displayed inside the alert box |
| `ErrorMessage` | `onRetry` | `() => void` | `undefined` | Optional retry callback; renders a `Try again` `Button` when provided |
| `SearchInput` | `value` | `string` | — | Controlled input value owned by the parent component |
| `SearchInput` | `onChange` | `(newText: string) => void` | — | Callback invoked with the updated string on every keystroke |
| `SearchInput` | `label` | `string` | `undefined` | Optional accessible `<label>` linked to the `<input>` |
| `SearchInput` | `placeholder` | `string` | `''` | Placeholder hint shown when the input is empty |
| `Accordion` | `children` | `ReactNode` | — | `AccordionItem` elements converted via `Children.toArray` |
| `AccordionItem` | `title` | `string` | — | Header button text read by `Accordion` via `child.props.title` |
| `AccordionItem` | `badge` | `string \| null` | `null` | Optional badge label shown on the item header |
| `AccordionItem` | `action` | `ReactNode` | `null` | Optional action element rendered beside the header button |
| `AccordionItem` | `error` | `ReactNode` | `null` | Optional error alert rendered below the item header |
| `AccordionItem` | `children` | `ReactNode` | — | Panel content mounted only while the item is open |
| `ButtonGroup` | `size` | `'sm' \| 'md'` | `undefined` | Size prop cloned onto every child `Button` |
| `ButtonGroup` | `variant` | `'primary' \| 'secondary' \| 'danger'` | `undefined` | Optional variant prop cloned onto every child `Button` |
| `ButtonGroup` | `children` | `ReactNode` | — | Child `Button` elements enhanced via `Children.map` and `cloneElement` |

## Reflection Questions

1. **Why can a normal variable not be used instead of state? What exactly happens when you call the setter function?**  
   A normal local variable resets to its initial value on every render and changing it does not notify React to update the UI. Calling a state setter schedules a re-render with the new state value and preserves that value across renders so the DOM stays in sync.

2. **Why is `tasks.push(x); setTasks(tasks);` wrong, and what should you write instead?**  
   `tasks.push(x)` mutates the existing array in place, so `setTasks(tasks)` receives the exact same array reference; React compares references with `Object.is` and may skip re-rendering or miss changes. Instead, create a new array immutably using the functional updater: `setTasks((current) => [...current, x])`.

3. **What does the dependency array of `useEffect` control? What happens if you leave it out, and what if you pass an empty array?**  
   The dependency array controls when React re-runs the effect after a render by comparing each listed value against the previous render. Leaving it out runs the effect after every single render, while passing `[]` runs the effect only once after the initial mount (and cleans up on unmount).

4. **What is the purpose of `...rest` in a reusable `Button`, and what is a "slot" prop such as `footer`?**  
   `...rest` collects any extra props passed to `Button` (such as `disabled`, `type`, `onClick`, or `aria-*`) and forwards them directly onto the underlying `<button>` element without hard-coding every attribute. A slot prop like `footer` accepts arbitrary JSX so the parent can inject custom content into a specific region of `Card` alongside `children`.

5. **Why can you not call `children.map(...)` directly, and how can a parent component read a property of its children?**  
   `children` is an opaque React prop—it can be `undefined`, a single React element, a string, or nested arrays rather than a plain JavaScript array. Using `Children.toArray(children)` or `Children.map(children, ...)` safely normalizes it so the parent can inspect `child.props` (e.g., `child.props.title`) or pass props with `cloneElement`.

6. **Does `fetch` throw an error for a 404 response? How do you handle it?**  
   No—`fetch` only rejects its Promise on network failures or aborted requests, not on HTTP error statuses like `404` or `500`. We handle HTTP errors by checking `if (!response.ok) throw new Error(\`Request failed with status \${response.status}\`)` before parsing the response body.
