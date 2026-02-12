# 🧠 Habit Intelligence

A gamified, AI-powered habit tracking web application that transforms personal habit-building into an engaging RPG-like experience. Built with Next.js 14, TypeScript, and Tailwind CSS.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?logo=tailwind-css)
![Radix UI](https://img.shields.io/badge/Radix_UI-latest-161618?logo=radix-ui)

---

## ✨ Features

### 🏠 Dashboard
- Personalized daily overview with task summary and XP targets
- Real-time streak tracking with reward milestones
- Categorized stat bars (Learning, Health, Mindfulness, Social, Spiritual)
- Animated profile card with level display

### 🤖 AI-Suggested Habits
- Smart habit recommendations with match-percentage scores
- One-click habit adoption with animated feedback
- Suggestions based on user behavior and goals

### 📋 Habit Management
- Browse, search, create, and customize habits
- Categories: Learning, Health, Mindfulness, Social, Spiritual, Productivity
- Configurable difficulty, frequency, and XP values
- Persistent storage using localStorage

### 📊 Analytics
- Weekly completion rate bar charts
- Streak progression line charts
- XP growth tracking over time
- Category distribution donut charts

### 🏆 Leaderboard
- Competitive ranking by level and XP
- Streak and achievement showcasing
- Badge collection display
- Rank change indicators

### 🎮 Gamification
- XP rewards on habit completion
- Streak tracking with visual fire indicators
- Level progression system
- Animated sparkle effects and glow transitions
- Achievement badges and rewards

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS, Glassmorphism |
| **UI Components** | Radix UI, shadcn/ui |
| **Charts** | Custom components (Bar, Line, Donut) |
| **Icons** | Lucide React |
| **Font** | Space Grotesk |
| **Animation** | anime.js, CSS animations |
| **State** | React hooks, localStorage |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [pnpm](https://pnpm.io/) package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ChaudharyKartik/Habit-Intelligence.git
   cd Habit-Intelligence
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Run the development server**
   ```bash
   pnpm dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
pnpm build
pnpm start
```

---

## 📁 Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Home / Dashboard
│   ├── layout.tsx          # Root layout with morphing background
│   ├── analytics/          # Analytics page with charts
│   ├── habits/             # Habit management page
│   └── leaderboard/        # Competitive leaderboard
├── components/
│   ├── charts/             # Custom chart components (Bar, Line, Donut)
│   ├── ui/                 # shadcn/ui component library
│   ├── header.tsx          # App header
│   ├── morphing-background.tsx  # Animated background
│   └── profile-avatar.tsx  # User avatar component
├── hooks/                  # Custom React hooks
│   ├── use-local-storage.tsx
│   └── use-mobile.tsx
├── lib/                    # Utility functions
└── styles/                 # Global styles
```

---

## 🎨 UI Design

The app features a **dark-themed glassmorphism** design with:
- Frosted glass card effects
- Morphing animated SVG backgrounds
- Smooth hover and scale transitions
- Gradient progress bars
- Responsive layout for mobile and desktop

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
