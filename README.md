# AI Artwork Card Generator

A modern web application that uses Claude AI's vision capabilities to analyze artwork images and generate beautiful, shareable artwork cards.

## Features

- **Image Upload**: Drag and drop or click to upload artwork images (JPEG, PNG, WebP)
- **AI Analysis**: Claude AI analyzes the artwork and generates:
  - Creative title
  - Art style detection
  - 2-3 sentence description
  - Theme identification
  - Estimated price range
  - Instagram-ready caption with hashtags
  - 3 alternate title suggestions
- **Beautiful Cards**: Professionally styled cards with clean black and white design
- **Copy to Clipboard**: Copy titles, descriptions, and captions with one click
- **Download as PNG**: Export your generated cards as high-quality PNG images
- **History**: View and manage previously generated cards (stored locally)
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **AI**: [Claude API](https://www.anthropic.com/api) (claude-3-5-sonnet-20241022) with vision capability
- **Image Export**: [html-to-image](https://www.npmjs.com/package/html-to-image)
- **Fonts**: Raleway (body) and Poppins (headings/prices)
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ installed
- An Anthropic API key with credits

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/ai-artwork-card-generator.git
   cd ai-artwork-card-generator
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root directory:
   ```bash
   cp .env.local.example .env.local
   ```

4. Add your Anthropic API key to `.env.local`:
   ```
   ANTHROPIC_API_KEY=your_api_key_here
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

### Getting a Claude API Key

1. Go to [Anthropic Console](https://console.anthropic.com/)
2. Sign up or log in to your account
3. Navigate to **Plans & Billing** to add credits
4. Go to **API Keys** and click "Create Key"
5. Copy the key and add it to your `.env.local` file

## Usage

1. **Upload an Artwork**: Drag and drop an image or click to browse
2. **Enter Artist Name**: Type the name of the artist
3. **Generate Card**: Click "Generate Card" to analyze the artwork
4. **View Results**: See the AI-generated artwork card
5. **Copy Content**: Use the copy buttons to copy titles, descriptions, or captions
6. **Download**: Click "Download PNG" to save the card as an image

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts          # Claude API integration
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout with fonts
│   └── page.tsx                  # Main page component
├── components/
│   ├── ActionButtons.tsx         # Generate/Reset buttons
│   ├── ArtistInput.tsx           # Artist name input
│   ├── ArtworkCard.tsx           # Card display with copy buttons
│   ├── CardPreview.tsx           # Card preview container
│   ├── ErrorMessage.tsx          # Error display
│   ├── Header.tsx                # App header with history button
│   ├── HistoryPanel.tsx          # History sidebar
│   ├── ImageUpload.tsx           # Drag & drop upload
│   ├── LoadingSpinner.tsx        # Loading animation
│   └── UploadSection.tsx         # Upload section wrapper
└── lib/
    └── history.ts                # Local storage history management
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `ANTHROPIC_API_KEY` | Your Anthropic API key for Claude | Yes |

---

## AI Tools Used

### Claude AI (Anthropic)

This project uses **Claude 3.5 Sonnet** with vision capabilities to analyze artwork images.

### How AI Helped Build This Project

1. **Image Analysis**: Claude's vision API analyzes uploaded artwork images and extracts:
   - Artistic style and movement
   - Visual composition and techniques
   - Emotional themes and mood
   - Estimated market value

2. **Content Generation**: Claude generates creative content including:
   - Evocative titles that capture the essence of the artwork
   - Descriptive paragraphs explaining the artwork
   - Instagram-ready captions with relevant hashtags
   - Alternative title suggestions

3. **Development Assistance**: Claude Code (this tool) helped with:
   - Implementing the API route for Claude integration
   - Debugging and error handling
   - Code refactoring for better organization

### AI Integration Flow

```
User uploads image → Base64 encoding → API Route → Claude Vision API
                                                          ↓
User sees card ← Frontend renders ← JSON response ← AI Analysis
```

---

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Acknowledgments

- [Anthropic](https://www.anthropic.com/) for Claude AI
- [Vercel](https://vercel.com/) for Next.js
- [Tailwind Labs](https://tailwindcss.com/) for Tailwind CSS
