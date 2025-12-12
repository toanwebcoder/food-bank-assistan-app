# 🍎 Food Bank Assistant

A powerful, private, and free AI co-pilot for food banks, built with Google Chrome's Built-in AI APIs. This application helps food bank volunteers and staff streamline their operations using on-device AI capabilities.

## Features

### 📦 Donation Item Profiler (Prompt API)
Transform quick notes into detailed, professional donation profiles. Volunteers can type simple notes about donated items, and the AI expands them into comprehensive profiles including:
- Item description and quantity
- Nutritional highlights
- Storage requirements
- Expiration dates
- Suggested uses

### 🍳 Recipe Generator (Writer API)
Create nutritious, budget-friendly recipes from available inventory. Enter the ingredients you have in stock, and the AI will generate:
- Simple, delicious recipes
- Step-by-step cooking instructions
- Nutritional tips
- Ingredient substitutions
- Customizable serving sizes

### ✓ Inventory Checker (Rewriter API)
Ensure professional, standardized inventory data. The AI proofreader:
- Fixes typos and grammar errors
- Standardizes units of measurement
- Corrects formatting inconsistencies
- Ensures professional clarity

### 🌐 Multi-Language Translator (Translator API)
Break down language barriers and serve diverse communities. Instantly translate:
- Food item descriptions
- Recipes and cooking instructions
- Inventory information
- Distribution guidelines

Support for 12+ languages including English, Spanish, French, German, Chinese, Arabic, and more.

### 📝 Food Information Summarizer (Summarizer API)
Quickly summarize long food descriptions, donation reports, or nutritional information:
- Key Points extraction
- TL;DR summaries
- Teaser summaries
- Headline generation

## Technology Stack

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Chrome Built-in AI APIs** - On-device AI capabilities
  - LanguageModel (Prompt API)
  - Writer API
  - Rewriter API
  - Translator API
  - Summarizer API
- **Marked** - Markdown parser for beautiful recipe rendering

## Prerequisites

To use this application, you need:

1. **Google Chrome Canary or Dev** (version 127 or higher)
2. Enable the following flags in `chrome://flags`:
   - `#optimization-guide-on-device-model` - Set to "Enabled"
   - `#prompt-api-for-gemini-nano` - Set to "Enabled"
   - `#translation-api` - Set to "Enabled"
   - `#summarization-api-for-gemini` - Set to "Enabled"
3. Restart Chrome after enabling flags

## Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/food-bank-assistant.git
cd food-bank-assistant
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in Google Chrome Canary/Dev

## Usage

### Starting the App

```bash
npm run dev
```

The app will check for Chrome Built-in AI availability on startup and display the status of each AI feature.

### Using Each Feature

1. **Donation Profiler**: Enter brief notes about donated items and click "Generate Profile"
2. **Recipe Generator**: List available ingredients and specify servings, then click "Generate Recipe"
3. **Inventory Checker**: Paste raw inventory entries and click "Check & Correct"
4. **Translator**: Select source and target languages, enter text, and click "Translate"

## Privacy & Security

All AI processing happens **on-device** using Chrome's Built-in AI:
- No data sent to external servers
- Complete privacy
- Works offline (after initial model download)
- Free to use

## Project Structure

```
food-bank-assistant/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main dashboard
│   └── globals.css         # Global styles
├── components/
│   ├── DonationProfiler.tsx
│   ├── RecipeGenerator.tsx
│   ├── InventoryChecker.tsx
│   └── Translator.tsx
├── lib/
│   └── chrome-ai.ts        # AI utility functions
├── types/
│   └── chrome-ai.d.ts      # TypeScript definitions
└── README.md
```

## Building for Production

```bash
npm run build
npm start
```

## Browser Compatibility

This application requires Chrome Canary or Dev with Built-in AI features enabled. It will not work in:
- Regular Chrome stable
- Firefox
- Safari
- Edge
- Other browsers

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for your food bank or charitable organization.

## Acknowledgments

- Built with Chrome Built-in AI APIs
- Inspired by the need to support food banks and communities
- Designed for volunteers and non-profit organizations

## Support

For issues or questions:
1. Check Chrome flags are enabled correctly
2. Ensure you're using Chrome Canary/Dev version 127+
3. Open an issue on GitHub

---

**Made with ❤️ for food banks and communities in need**
