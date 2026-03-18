# Forex Cashback Corretoras Landing Page

A professional, high-converting landing page for a Forex Cashback platform built with React, Vite, TypeScript, Tailwind CSS, and Supabase.

## 🎨 Design Features

- **Dark Premium Theme**: Sleek dark background with neon green highlights
- **Glassmorphism Effects**: Modern glass-like UI elements with blur effects
- **Responsive Design**: Fully responsive layout for desktop, tablet, and mobile
- **Smooth Animations**: Floating elements, glowing effects, and smooth transitions
- **Interactive Components**: Sticky header, hover effects, and animated charts

## 🚀 Tech Stack

- **React 18** - UI Framework
- **Vite** - Build Tool
- **TypeScript** - Type Safety
- **Tailwind CSS** - Styling
- **Supabase** - Backend (Ready for integration)
- **Lucide React** - Icon Library

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file in the root directory (copy from `.env.local.example`):
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser at `http://localhost:3000`

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx      # Primary, secondary, outline button variants
│   └── SectionTitle.tsx # Consistent section headers
├── sections/           # Page sections
│   ├── Header.tsx      # Sticky navigation with blur effect
│   ├── HeroSection.tsx # Hero with CTA and animated chart
│   ├── HowItWorks.tsx  # 3-step process cards
│   ├── BrokersRanking.tsx # Broker comparison table/cards
│   ├── CTASection.tsx  # Lead capture form
│   └── Footer.tsx      # Footer with links and contact
├── lib/                # Utilities and integrations
│   └── supabase.ts     # Supabase client configuration
├── types/              # TypeScript type definitions
│   └── index.ts        # Broker and Lead interfaces
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles and Tailwind utilities
```

## 🎯 Key Sections

### Header
- Sticky navigation with glassmorphism effect
- Mobile-responsive menu
- Smooth scroll to sections

### Hero Section
- Eye-catching headline with gradient text
- Dual CTA buttons (Primary and Outline)
- Social proof metrics (Users, Cashback Paid, Rating)
- Animated financial chart mockup
- Floating glassmorphic cards

### How It Works
- 3-step process with icon cards
- Hover effects and animations
- Clear, concise explanations

### Brokers Ranking
- Desktop: Beautiful table layout
- Mobile: Card-based layout
- Displays: IC Markets, Exness, XM, FBS
- Shows cashback rates, ratings, regulation, features

### CTA Section
- Lead capture form (Name, Email, Phone)
- Form validation
- Success state with animation
- Trust badges

### Footer
- Company information
- Quick links navigation
- Legal links
- Contact information
- Social media links
- Risk disclaimer

## 🎨 Color Palette

- **Background**: Dark shades (#0a0a0f, #111118, #181820)
- **Primary Green**: Neon green (#00ff88) with glow effects
- **Text**: White for headings, gray tones for body
- **Glass Effects**: Semi-transparent white overlays with blur

## 🔧 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## 🌟 Features

- ✅ Fully responsive design
- ✅ TypeScript for type safety
- ✅ Tailwind CSS with custom theme
- ✅ Smooth scroll navigation
- ✅ Animated components
- ✅ Glassmorphism effects
- ✅ Mobile-friendly navigation
- ✅ SEO-optimized HTML structure
- ✅ Ready for Supabase integration

## 🔮 Future Enhancements

- Connect form submissions to Supabase database
- Add broker data from Supabase
- Implement user authentication
- Add dashboard for registered users
- Real-time cashback tracking
- Email notifications
- Admin panel for broker management

## 📝 License

This project is private and proprietary.

## 🤝 Support

For support, email contato@forexcashback.com

---

Built with ❤️ for Forex traders
