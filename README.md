# Can I Consume It

A Chrome extension that analyzes books on GoodReads and displays their Cambridge English reading level (CEFR: A1-C2), helping language learners find books that match their proficiency level.

## Features

- **Automatic Detection** - Recognizes GoodReads book pages and analyzes them automatically
- **AI-Powered Analysis** - Uses OpenAI's GPT-4o-mini to evaluate reading difficulty
- **Cambridge Levels** - Displays standardized CEFR levels from A1 (Beginner) to C2 (Proficiency)
- **Confidence Indicators** - Shows how confident the analysis is (high/medium/low)
- **Smart Caching** - Stores results for 30 days to minimize API calls
- **Secure Storage** - API key stored locally in Chrome's secure storage

## How It Works

1. Visit any book page on GoodReads
2. The extension extracts book metadata (title, author, description, genres, reviews)
3. Sends the data to OpenAI for analysis
4. Displays a color-coded badge with the reading level

### Cambridge English Levels

| Level | Name | Description |
|-------|------|-------------|
| A1 | Beginner | Basic vocabulary, simple sentences |
| A2 | Elementary | Everyday expressions, basic communication |
| B1 | Intermediate | Main points on familiar topics |
| B2 | Upper Intermediate | Complex texts, abstract topics |
| C1 | Advanced | Demanding texts, implicit meaning |
| C2 | Proficiency | Near-native comprehension |

## Installation

### Prerequisites

- Node.js (v18 or higher)
- Chrome browser

### Build from Source

```bash
# Clone the repository
git clone https://github.com/your-username/can-i-consume-it.git
cd can-i-consume-it

# Install dependencies
npm install

# Build the extension
npm run build
```

### Load in Chrome

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top right)
3. Click **Load unpacked**
4. Select the `dist` folder from this project

## Configuration

1. Click the extension icon in Chrome toolbar
2. Enter your OpenAI API key (must start with `sk-`)
3. Click **Save**

> You can get an API key from [OpenAI Platform](https://platform.openai.com/api-keys)

## Usage

1. Go to any GoodReads book page (e.g., `goodreads.com/book/show/...`)
2. Wait for the analysis to complete (a few seconds)
3. View the reading level badge near the book title
4. Hover over the badge for more details

## Development

```bash
# Start development mode (watches for changes)
npm run dev

# Build for production
npm run build

# Type check without building
npm run typecheck
```

## Tech Stack

- **TypeScript** - Type-safe development
- **esbuild** - Fast bundling
- **Chrome Extension Manifest V3** - Modern extension architecture
- **OpenAI API** - GPT-4o-mini for analysis

## Project Structure

```
can-i-consume-it/
├── src/
│   ├── background/      # Service worker for API calls
│   ├── content/         # Content scripts for GoodReads pages
│   ├── popup/           # Extension settings UI
│   ├── shared/          # Types, constants, storage utilities
│   └── utils/           # Cache and OpenAI integration
├── public/              # Static assets (icons)
├── dist/                # Build output
├── manifest.json        # Extension manifest
└── esbuild.config.js    # Build configuration
```
