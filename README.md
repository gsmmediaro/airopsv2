# AI SEO CRM MVP Dashboard

A strict local MVP dashboard for tracking company mentions across AI platforms (ChatGPT, Perplexity, Gemini).

## Features

- **Company Management**: Add, edit, and delete companies
- **Keyword Tracking**: Track keywords per company
- **Dashboard Metrics**: View total companies, keywords, and average visibility
- **Results Table**: See simulated search visibility across AI platforms
- **Manual Refresh**: Regenerate random results for testing

## Tech Stack

- React 18
- TypeScript
- Vite (fast development)
- No external dependencies (except React)
- No authentication, no backend, no cloud services

## Data Models

### Company
```typescript
{ id: string, name: string }
```

### Keyword
```typescript
{ id: string, companyId: string, keyword: string }
```

### Result
```typescript
{
  keywordId: string,
  companyId: string,
  platform: "ChatGPT" | "Perplexity" | "Gemini",
  status: "mentioned" | "not mentioned" | "cited",
  lastUpdated: Date
}
```

## Installation & Running

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```

The app will open at `http://localhost:5173`

### 3. Build for production
```bash
npm run build
```

## Usage

1. **Add a Company**: Enter company name and click "Add Company"
2. **Select Company**: Click "Select" to manage keywords for that company
3. **Add Keywords**: Enter keywords/phrases to track for the selected company
4. **View Results**: See simulated visibility across AI platforms in the results table
5. **Refresh Results**: Click "🔄 Refresh All Results" to regenerate random statuses

## Important Notes

- **All data is in-memory**: Refreshing the browser will lose all data
- **No persistence**: This is a strict local MVP for validation only
- **Simulated results**: All platform statuses are randomly generated
- **No authentication**: No login or user management

## Project Structure

```
/
├── src/
│   ├── App.tsx          # Main application component
│   ├── main.tsx         # Entry point
│   └── types.ts         # TypeScript type definitions
├── index.html           # HTML entry point
├── package.json         # Dependencies
├── tsconfig.json        # TypeScript configuration
└── vite.config.ts       # Vite configuration
```

## Next Steps

After validating the MVP, consider:
- Adding persistent storage (localStorage or database)
- Real API integration for actual AI platform searches
- User authentication
- Advanced analytics and reporting
- Export functionality for results
- Company comparison views
