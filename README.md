# Azure Periodic Table

An interactive periodic table of Azure services with AI-powered chat assistance. Built by BITSUMMIT.

**Live Site:** [azureperiodictable.bitsummit.com](https://azureperiodictable.bitsummit.com)

## Features

- Interactive periodic table grid of 40+ Azure services
- Category-based color coding (Compute, Networking, Storage, etc.)
- Search and filter functionality
- Detailed resource pages with:
  - Service descriptions and naming conventions
  - Terraform, Bicep, and ARM template examples
  - AI-powered chat (Claude) for service-specific questions
- Responsive design with dark/light mode
- Static site generation for fast performance

## Tech Stack

- **Framework:** Next.js 16 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + shadcn/ui
- **AI:** Anthropic Claude API
- **Deployment:** Azure Static Web Apps

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/azure-periodic-table.git
cd azure-periodic-table

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Add your Anthropic API key to .env.local
# ANTHROPIC_API_KEY=your_key_here
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Build

```bash
npm run build
```

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── api/chat/          # AI chat API route
│   ├── resource/[slug]/   # Dynamic resource pages
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── layout/           # Header, footer
│   ├── periodic-table/   # Grid and card components
│   ├── resource-detail/  # Detail panel and chat
│   └── ui/               # shadcn/ui components
├── data/
│   └── resources.json    # Azure resources data
├── lib/                  # Utilities
├── types/                # TypeScript types
└── public/               # Static assets
```

## Deployment

This project is configured for Azure Static Web Apps with GitHub Actions CI/CD.

### Setup

1. Create an Azure Static Web App in the Azure Portal
2. Copy the deployment token
3. Add `AZURE_STATIC_WEB_APPS_API_TOKEN` to GitHub repository secrets
4. Add `ANTHROPIC_API_KEY` to GitHub repository secrets
5. Push to main branch to trigger deployment

## Environment Variables

| Variable | Description |
|----------|-------------|
| `ANTHROPIC_API_KEY` | Anthropic Claude API key for chat functionality |
| `NEXT_PUBLIC_SITE_URL` | Site URL for SEO meta tags |

## License

Proprietary - BITSUMMIT

## Contributing

This is a private project. Contact BITSUMMIT for contribution guidelines.
