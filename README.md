# 🚀 Space Grabber

A demo project showcasing how [Fern](https://buildwithfern.com) generates type-safe SDKs from OpenAPI specifications. Built for NASA's Astronomy Picture of the Day (APOD) API.

## Overview

This project demonstrates:
- Creating an OpenAPI specification for an existing API
- Using Fern to auto-generate a TypeScript SDK
- Building a web app that uses the generated SDK
- The developer experience improvements SDKs provide over raw API calls

## Project Structure

```
space-grabber/
├── fern/                    # Fern configuration
│   ├── fern.config.json     # Fern project config
│   ├── generators.yml       # SDK generator settings
│   └── openapi/
│       └── openapi.json     # OpenAPI spec for NASA APOD
├── sdks/
│   └── typescript/          # Auto-generated TypeScript SDK
├── demo/
│   ├── index.html          # Web app UI
│   ├── app.js              # App logic using SDK
│   └── nasa-sdk.js         # Bundled SDK for browser
└── test-sdk.ts             # Node.js SDK test
```

## Quick Start

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repo
git clone https://github.com/Jdouville8/nasa-api-fern-demo
cd space-grabber

# Install dependencies
npm install

# Install Fern CLI
npm install -g fern-api
```

### Generate the SDK

```bash
fern generate
```

### Run the Demo

```bash
# Bundle SDK for browser
npx esbuild sdks/typescript/index.ts --bundle --format=esm --outfile=demo/nasa-sdk.js --platform=browser

# Start local server
npx serve demo
```

Open http://localhost:3000 in your browser.

### Test the SDK (Node.js)

```bash
npx tsx test-sdk.ts
```

## Before vs After

### ❌ Before: Raw Fetch

```javascript
const url = `https://api.nasa.gov/planetary/apod?api_key=${key}&date=${date}`;
const response = await fetch(url);
const data = await response.json();
// No type safety, no autocomplete, manual error handling
console.log(data.title);
```

### ✅ After: Fern SDK

```typescript
import { NasaApiClient } from './sdks/typescript/Client';

const client = new NasaApiClient({});
const data = await client.getApod({
  api_key: key,
  date: date
});
// Full type safety, autocomplete, automatic error handling
console.log(data.title);
```

## Benefits of Using Fern

| Feature | Raw API Calls | Fern SDK |
|---------|---------------|----------|
| Type Safety | ❌ | ✅ |
| IDE Autocomplete | ❌ | ✅ |
| Error Handling | Manual | Automatic |
| Maintenance | Update everywhere | Regenerate |
| Time to Integrate | ~30 min/endpoint | ~2 min total |

## How It Works

1. **OpenAPI Specification** - Describes the API structure, endpoints, parameters, and response types
2. **Fern Configuration** - Tells Fern which generators to use and where to output
3. **SDK Generation** - `fern generate` creates a fully-typed TypeScript client
4. **Integration** - Import and use the client in your application

## API Reference

### NasaApiClient

```typescript
const client = new NasaApiClient({});
```

### getApod(request)

Fetches the Astronomy Picture of the Day.

**Parameters:**
- `api_key` (required): Your NASA API key
- `date` (optional): Date in YYYY-MM-DD format
- `hd` (optional): Return HD image URL

**Returns:** ApodResponse

```typescript
interface ApodResponse {
  title: string;
  date: string;
  explanation: string;
  url: string;
  hdurl?: string;
  media_type: 'image' | 'video';
  copyright?: string;
}
```

## Get a NASA API Key

1. Go to https://api.nasa.gov/
2. Sign up for a free API key
3. Add it to your .env file:

```
NASA_API_KEY=your_key_here
```

## Technologies Used

- [Fern](https://buildwithfern.com) - SDK generation
- [TypeScript](https://typescriptlang.org) - Type-safe JavaScript
- [esbuild](https://esbuild.github.io) - Fast bundler
- NASA APOD API - Data source

## License

MIT

---

Built with ❤️ to demonstrate Fern's SDK generation capabilities.
