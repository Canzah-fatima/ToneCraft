# 🎭 ToneCraft

> **An AI-powered Tone Transformer built with Next.js 14 and the Gemini API that rewrites text into the perfect voice for any audience while preserving its original meaning.**

ToneCraft is a modern AI writing assistant that transforms emails, social posts, product descriptions, messages, and other written content into different tones with a single click. Whether you need a professional email, a persuasive marketing message, or a casual social media caption, ToneCraft intelligently adapts your writing while preserving its original intent and context.

---

## ✨ Features

### 🎭 Intelligent Tone Transformation

Rewrite any text into multiple writing styles while preserving its meaning.

**Available tones include:**

- Professional
- Friendly
- Casual
- Formal
- Persuasive
- Confident
- Empathetic
- Luxury
- Minimal
- Playful
- Bold
- Storytelling
- Technical
- Custom Tone

---

### 🌍 Platform-Aware Writing

Optimize your content for different communication channels.

Supported platforms include:

- LinkedIn
- Instagram
- Twitter / X
- Email

Each platform applies tailored formatting and character guidance.

---

### ⚙️ AI Controls

Fine-tune the generated output with adjustable model parameters.

- Temperature
- Top-P
- Live parameter preview

---

### 🧠 Smart Prompt Engineering

ToneCraft uses a structured prompt pipeline to deliver:

- Consistent AI responses
- Tone-aware rewriting
- Platform-aware optimization
- Reliable output quality
- Support for custom writing styles

---

### ✅ Reliable Output Validation

Every AI response is validated using **Zod** before rendering, ensuring structured and predictable results.

---

### 🚀 Modern User Experience

- Responsive design
- Beautiful loading skeletons
- Smooth Framer Motion animations
- Copy to clipboard
- Download generated text
- One-click regeneration
- Clean typography
- Dark mode interface

---

## 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Icons | Lucide React |
| AI Model | Gemini 2.5 Flash |
| API | Gemini API (`@google/genai`) |
| Validation | Zod |

---

## 📸 Screenshots

> Below are some screenshots of the application.

<p align="center">
  <img src="https://github.com/user-attachments/assets/a33f11d4-34b7-4ff4-8b8e-0b5175b87ede" alt="Mobile Home Screen" width="260"/>
  <img src="https://github.com/user-attachments/assets/45c46ed6-7611-4416-aed9-8696b8b01a74" alt="Tone Selection Screen" width="260"/>
  <img src="https://github.com/user-attachments/assets/ba45432e-affe-47f5-a24e-a9d62b103c03" alt="Generated Output Screen" width="260"/>
</p>

<br>

---

  <img src="https://github.com/user-attachments/assets/07ae3f84-d619-471c-9dca-030163127656" alt="Desktop View" width="900"/>
  <img src="https://github.com/user-attachments/assets/ac1955c3-9fff-430d-b6d2-9fbcb5fe7f9e" alt="Desktop Output View" width="900"/>

---

# 🚀 Getting Started

## Prerequisites

Before running the project, make sure you have:

- Node.js 18 or later
- npm
- A free Gemini API Key

Get your API key from **Google AI Studio**.

---

## Installation

Clone the repository.

```bash
git clone https://github.com/your-username/tonecraft.git

cd tonecraft
```

Install dependencies.

```bash
npm install
```

---

## Environment Variables

Create a `.env.local` file in the project root.

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

---

## Running the Application

Start the development server.

```bash
npm run dev
```

Visit:

```
http://localhost:3000
```

---

## 📂 Project Structure

```text
tonecraft
│
├── app
│   ├── api
│   │   └── generate
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components
│   ├── Header.tsx
│   ├── PlatformSelector.tsx
│   ├── ToneSelector.tsx
│   ├── SliderField.tsx
│   ├── OutputPanel.tsx
│   └── ui/
│
├── lib
│   ├── prompt.ts
│   ├── retry.ts
│   ├── schema.ts
│   ├── tones.ts
│   ├── platformRules.ts
│   └── utils.ts
│
├── public
├── .env.example
└── README.md
```

---

## 📜 Available Scripts

| Command | Description |
|----------|-------------|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the application for production |
| `npm run start` | Runs the production build |
| `npm run lint` | Runs ESLint checks |

---

## 💡 Why ToneCraft?

Most AI writing tools focus on generating entirely new content.

ToneCraft takes a different approach by focusing on **rewriting instead of generating**. It intelligently transforms existing text into different communication styles while preserving the original meaning, making it ideal for professionals, marketers, creators, students, and businesses.

Perfect for:

- Professional emails
- LinkedIn posts
- Instagram captions
- Marketing copy
- Customer support replies
- Business communication
- Product descriptions
- Social media content

---

## 🛣 Roadmap

- [ ] Save generation history
- [ ] Export as PDF
- [ ] Export as Markdown
- [ ] Prompt templates
- [ ] Bulk transformations
- [ ] Additional platform presets
- [ ] More tone presets
- [ ] Multi-language support

---

## 🤝 Contributing

Contributions, feature requests, and bug reports are welcome.

If you'd like to contribute:

1. Fork the repository.
2. Create a new branch.

```bash
git checkout -b feature/new-feature
```

3. Commit your changes.

```bash
git commit -m "Add new feature"
```

4. Push your branch.

```bash
git push origin feature/new-feature
```

5. Open a Pull Request.

---

## 📄 License

This project is licensed under the **MIT License**.

See the **LICENSE** file for more information.

---

## ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.

Your support helps others discover the project and motivates future improvements.
