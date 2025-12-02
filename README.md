# Tech Glossary

A minimal static Tech Glossary project with search functionality.

## Features

- Display glossary entries with terms, descriptions, and tags
- Search and filter entries by term, description, or tags
- Responsive design with Tailwind CSS

## Running the Project

Open `index.html` in a web browser.

## Testing

This project uses Vitest for unit testing.

### Setup

1. **Install Node.js** (if not already installed)
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation: `node --version`

2. **Install project dependencies**
   ```bash
   npm install
   ```
   This will install Vitest as a development dependency.

### Run Tests

**Run tests once:**
```bash
npm test
```

**Run tests in watch mode** (re-runs on file changes):
```bash
npm run test:watch
```

### Test Coverage

The test suite includes unit tests for the `filterGlossary` function, covering:
- Empty search terms (empty string and whitespace)
- Case-insensitive matching
- Filtering by term, description, and tags
- Partial matches
- No matches found scenarios

## Project Structure

```
cursor-training/
├── index.html          # Main HTML file
├── styles.css          # Custom styles
├── glossary.js         # Glossary data and functions
├── glossary.test.js    # Unit tests
├── package.json        # Project dependencies and scripts
└── README.md           # This file
```

