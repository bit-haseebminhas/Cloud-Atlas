# Azure Periodic Table - Design Document

**Date:** 2026-01-28
**Project:** BITSUMMIT Azure Periodic Table
**URL:** https://azureperiodictable.bitsummit.com

## Overview

Replicate the Azure Periodic Table (azureperiodictable.com) with BITSUMMIT branding, featuring an interactive grid of Azure services with detailed information, naming conventions, code examples, and AI-powered chat.

---

## Tech Stack

| Component | Technology |
|-----------|------------|
| Framework | Next.js 14+ (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + shadcn/ui |
| Data | Static JSON file |
| AI Chat | Anthropic Claude API |
| Deployment | Azure Static Web Apps |
| Domain | azureperiodictable.bitsummit.com |

---

## Project Structure

```
azure-periodic-table/
├── app/
│   ├── layout.tsx              # Root layout with BITSUMMIT branding
│   ├── page.tsx                # Main periodic table grid
│   ├── resource/
│   │   └── [slug]/
│   │       └── page.tsx        # Resource detail page (SSG)
│   └── api/
│       └── chat/
│           └── route.ts        # Claude AI chat endpoint
├── components/
│   ├── ui/                     # shadcn/ui components
│   ├── periodic-table/
│   │   ├── grid.tsx            # Main grid layout
│   │   ├── resource-card.tsx   # Individual resource card
│   │   ├── search.tsx          # Search input with autocomplete
│   │   └── category-filter.tsx # Category filter dropdown
│   ├── resource-detail/
│   │   ├── detail-panel.tsx    # Slide-over panel container
│   │   ├── general-section.tsx # Description, namespace, refs
│   │   ├── chat-section.tsx    # AI chat interface
│   │   ├── naming-section.tsx  # Naming conventions
│   │   └── code-section.tsx    # Code examples with tabs
│   └── layout/
│       ├── header.tsx          # Site header
│       ├── toolbar.tsx         # Share, download, search, filter
│       └── theme-toggle.tsx    # Dark/light mode
├── data/
│   └── resources.json          # All 120+ Azure resources
├── lib/
│   ├── anthropic.ts            # Claude API client
│   ├── resources.ts            # Resource data helpers
│   └── utils.ts                # General utilities
├── types/
│   └── resource.ts             # TypeScript interfaces
└── public/
    ├── icons/                  # Azure service icons (SVG)
    └── images/                 # BITSUMMIT logo, OG images
```

---

## Data Structure

### Resource Interface

```typescript
interface AzureResource {
  id: string;                    // URL slug: "virtual-machine-windows"
  name: string;                  // Display name: "Virtual Machine Windows"
  prefix: string;                // Naming prefix: "vmw"
  category: Category;            // Category key: "compute-web"
  icon: string;                  // Icon path: "/icons/vm-windows.svg"
  description: string;           // Full description text
  namespace: string;             // Azure namespace: "Microsoft.Compute/virtualMachines"

  naming: {
    convention: string;          // Recommended prefix: "vmw"
    length: string;              // Character limit: "1-15"
    validCharacters: string;     // Allowed characters description
    scope: string;               // Uniqueness scope: "resource group"
  };

  references: {
    microsoftLearn?: string;     // Microsoft Learn documentation URL
    pricing?: string;            // Azure pricing calculator URL
  };

  code: {
    terraform?: string;          // Terraform HCL example
    bicep?: string;              // Bicep template example
    arm?: string;                // ARM JSON template example
  };

  suggestedQuestions: string[];  // AI chat suggested prompts
}

type Category =
  | "general"
  | "networking"
  | "compute-web"
  | "containers"
  | "databases"
  | "storage"
  | "ai-ml"
  | "analytics-iot"
  | "virtual-desktop"
  | "dev-tools"
  | "integration"
  | "migration"
  | "management";
```

### Category Configuration

```typescript
interface CategoryConfig {
  id: Category;
  name: string;
  color: string;        // Tailwind color class
  bgColor: string;      // Background color
  textColor: string;    // Text color for contrast
}

const categories: CategoryConfig[] = [
  { id: "general", name: "General", color: "blue", bgColor: "bg-blue-500", textColor: "text-white" },
  { id: "networking", name: "Networking", color: "amber", bgColor: "bg-amber-400", textColor: "text-gray-900" },
  { id: "compute-web", name: "Compute & Web", color: "red", bgColor: "bg-red-500", textColor: "text-white" },
  { id: "containers", name: "Containers", color: "orange", bgColor: "bg-orange-500", textColor: "text-white" },
  { id: "databases", name: "Databases", color: "teal", bgColor: "bg-teal-500", textColor: "text-white" },
  { id: "storage", name: "Storage", color: "purple", bgColor: "bg-purple-500", textColor: "text-white" },
  { id: "ai-ml", name: "AI & ML", color: "sky", bgColor: "bg-sky-500", textColor: "text-white" },
  { id: "analytics-iot", name: "Analytics & IoT", color: "yellow", bgColor: "bg-yellow-400", textColor: "text-gray-900" },
  { id: "virtual-desktop", name: "Virtual Desktop", color: "violet", bgColor: "bg-violet-500", textColor: "text-white" },
  { id: "dev-tools", name: "Dev Tools", color: "pink", bgColor: "bg-pink-500", textColor: "text-white" },
  { id: "integration", name: "Integration", color: "rose", bgColor: "bg-rose-500", textColor: "text-white" },
  { id: "migration", name: "Migration", color: "fuchsia", bgColor: "bg-fuchsia-500", textColor: "text-white" },
  { id: "management", name: "Management", color: "pink", bgColor: "bg-pink-400", textColor: "text-white" },
];
```

---

## UI Components

### Header
- BITSUMMIT logo (left aligned)
- "The Azure Periodic Table" title with Azure icon
- Social links: GitHub repository, LinkedIn
- Dark/light mode toggle (right aligned)

### Toolbar
- **Share button:** Copy link to clipboard, social share options
- **Download button:** Export table as PNG or PDF
- **Search input:** Real-time filtering with autocomplete
- **Category filter:** Dropdown to filter by service category
- **Fullscreen toggle:** Expand to full viewport

### Periodic Table Grid
- CSS Grid layout replicating original arrangement
- Responsive: adjusts columns on smaller screens
- Each card displays:
  - Service icon (top left)
  - Character length constraint (top right)
  - Naming prefix (large, centered)
  - Service name (below prefix)
  - Truncated description (bottom)
- Hover state: subtle elevation/shadow
- Click: opens detail panel

### Resource Detail Panel
Slide-over panel from right side:

1. **Header**
   - Close button (X)
   - Service icon + full name

2. **General Section**
   - Full description
   - Azure namespace and entity
   - Category badge (colored)
   - Reference links (Microsoft Learn, Pricing)

3. **Chat Section**
   - "Powered by AI" badge
   - Message input field
   - Send button
   - Suggested questions (clickable chips)
   - Chat message history

4. **Naming Section**
   - Naming convention/prefix
   - Character length limits
   - Valid characters description
   - Uniqueness scope

5. **Code Section**
   - Tab navigation: Terraform | Bicep | ARM Template
   - Syntax-highlighted code block
   - Copy to clipboard button
   - Link to official documentation

---

## BITSUMMIT Theme

### Colors

```typescript
const theme = {
  // Primary brand colors
  primary: {
    DEFAULT: "#ef4444",     // Coral/red accent
    foreground: "#ffffff",
  },

  // Background colors
  background: {
    dark: "#0f172a",        // Dark navy (dark mode)
    light: "#ffffff",       // White (light mode)
  },

  // Surface colors (cards, panels)
  surface: {
    dark: "#1e293b",        // Slate-800
    light: "#f8fafc",       // Slate-50
  },

  // Text colors
  text: {
    dark: {
      primary: "#f8fafc",   // White
      secondary: "#94a3b8", // Slate-400
    },
    light: {
      primary: "#0f172a",   // Navy
      secondary: "#64748b", // Slate-500
    },
  },
};
```

### Typography
- Font family: Inter (or system sans-serif fallback)
- Headings: Bold weight
- Body: Regular weight
- Code: JetBrains Mono or Fira Code

### Dark Mode (Default)
- Navy background (#0f172a)
- Slate surface colors for cards
- White/light gray text
- Coral accent for CTAs and highlights

### Light Mode
- White background
- Light gray surface colors
- Dark navy text
- Coral accent maintained

---

## AI Chat Integration

### API Route

```typescript
// app/api/chat/route.ts
import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: Request) {
  const { message, resource } = await request.json();

  const systemPrompt = `You are an Azure expert assistant helping users understand ${resource.name}.

Context about this service:
- Description: ${resource.description}
- Namespace: ${resource.namespace}
- Category: ${resource.category}
- Naming convention: ${resource.naming.convention}

Provide helpful, accurate information about this Azure service. Keep responses concise but informative. Include CLI commands, best practices, or code examples when relevant.`;

  const stream = await anthropic.messages.stream({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1024,
    system: systemPrompt,
    messages: [{ role: "user", content: message }],
  });

  return new Response(stream.toReadableStream());
}
```

### Default Suggested Questions
1. "What are the key features of this service?"
2. "What are some common CLI commands to work with this service?"
3. "Can you show me how to deploy this with Terraform?"
4. "What is the pricing model of this service?"

### Rate Limiting
- Client-side: Debounce input, disable send while streaming
- Server-side: 10 requests/minute per IP (implement with middleware)

---

## Deployment

### Azure Static Web Apps

**GitHub Actions Workflow:**
```yaml
# .github/workflows/azure-static-web-apps.yml
name: Azure Static Web Apps CI/CD

on:
  push:
    branches:
      - main
  pull_request:
    types: [opened, synchronize, reopened, closed]
    branches:
      - main

jobs:
  build_and_deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build
        env:
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}

      - name: Deploy
        uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
          repo_token: ${{ secrets.GITHUB_TOKEN }}
          action: "upload"
          app_location: "/"
          api_location: ""
          output_location: "out"
```

### Environment Variables

| Variable | Description | Location |
|----------|-------------|----------|
| `ANTHROPIC_API_KEY` | Claude API key | Azure SWA secrets |
| `NEXT_PUBLIC_SITE_URL` | Production URL | Build config |

### Custom Domain Setup
1. Add custom domain in Azure SWA portal
2. Configure DNS CNAME: `azureperiodictable.bitsummit.com` → Azure SWA URL
3. SSL certificate auto-provisioned by Azure

---

## SEO & Performance

### Meta Tags (per resource page)
```typescript
export function generateMetadata({ params }): Metadata {
  const resource = getResourceBySlug(params.slug);
  return {
    title: `${resource.name} | BITSUMMIT Azure Periodic Table`,
    description: resource.description.substring(0, 160),
    openGraph: {
      title: resource.name,
      description: resource.description,
      images: [`/og/${resource.id}.png`],
    },
  };
}
```

### Performance
- Static generation (SSG) for all 120+ resource pages
- Image optimization via Next.js Image component
- JSON data bundled at build time
- Lazy load detail panel content
- Code splitting for syntax highlighter

### Sitemap
Auto-generated sitemap.xml including all resource URLs

---

## Implementation Phases

### Phase 1: Foundation
- [ ] Initialize Next.js project with TypeScript
- [ ] Configure Tailwind CSS and shadcn/ui
- [ ] Set up project structure
- [ ] Create BITSUMMIT theme configuration

### Phase 2: Data & Types
- [ ] Define TypeScript interfaces
- [ ] Create resources.json with all 120+ Azure services
- [ ] Build data access utilities
- [ ] Download/organize Azure service icons

### Phase 3: Core UI
- [ ] Build header and toolbar components
- [ ] Create periodic table grid layout
- [ ] Implement resource cards
- [ ] Add search functionality
- [ ] Add category filtering

### Phase 4: Resource Detail
- [ ] Build slide-over panel
- [ ] Implement all detail sections
- [ ] Add code syntax highlighting
- [ ] Create copy-to-clipboard functionality

### Phase 5: AI Chat
- [ ] Set up Anthropic API integration
- [ ] Create chat API route
- [ ] Build chat UI component
- [ ] Implement streaming responses
- [ ] Add suggested questions

### Phase 6: Polish & Deploy
- [ ] Implement dark/light mode toggle
- [ ] Add share/download functionality
- [ ] Configure Azure Static Web Apps
- [ ] Set up custom domain
- [ ] Performance optimization
- [ ] SEO implementation

---

## Success Criteria

1. Full feature parity with original azureperiodictable.com
2. BITSUMMIT branding consistently applied
3. All 120+ Azure resources included with complete data
4. AI chat functional and helpful
5. Responsive design (mobile to desktop)
6. Dark/light mode working
7. Deployed to azureperiodictable.bitsummit.com
8. Page load under 3 seconds
9. Lighthouse score > 90 for all categories
