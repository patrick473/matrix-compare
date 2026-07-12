# Matrix Compare

A domain-independent Angular application that lets users define criteria, add items, and compare them side-by-side in a configurable matrix table.

## Features

- **Criteria Manager**: Add, rename, reorder, and delete criteria columns. Each criterion has a type: text, number, or boolean toggle.
- **Item Manager**: Add, rename, and delete item rows.
- **Comparison Matrix**: Inline-editable cells with orientation toggle (items-as-rows vs items-as-columns).
- **localStorage persistence**: Full board state survives page refresh.
- **Reset board**: Clears all state after a confirmation prompt.

## Development

```bash
npm install
ng serve
```

## Production Build

```bash
ng build --configuration production
```

## Tests

```bash
ng test --watch=false
```

## Tech Stack

- Angular 22 (standalone components)
- Angular Material 22
- BehaviorSubject-based state service
- SCSS styling
