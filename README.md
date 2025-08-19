# Educontech-25 Landing Page

A modern, interactive landing page for the Maharashtra State Level Conference on Education–Content–Technology–AI Integration & Business.

## 🎯 Project Overview

This is a React-based landing page for the Educontech-25 conference featuring:

- **Modern Design**: Clean, professional design with royal blue, white, and soft yellow color scheme
- **Fully Responsive**: Optimized for desktop and mobile devices
- **Interactive Elements**: Smooth animations, expandable cards, and interactive tabs
- **Sticky Navigation**: Fixed header with smooth scrolling to sections
- **Contact Integration**: Direct WhatsApp, phone, and email integration

## 🚀 Features

### Design Elements
- **Color Theme**: Royal Blue (primary), White, Soft Yellow (accents)
- **Typography**: Inter font family for clean, modern appearance
- **Animations**: Smooth hover effects and transitions
- **Glass Morphism**: Modern backdrop blur effects

### Sections
1. **Hero Banner** - Main conference information with CTA buttons
2. **About Conference** - Purpose and key statistics
3. **Interactive Agenda** - Tabbed layout with session details
4. **Key Themes** - Expandable cards for core discussion topics
5. **Creepon Presentations** - Highlight cards for ADDONS-i and Business Ganimi
6. **Why Attend** - Benefits grid with icons
7. **Registration** - Multiple contact methods and CTA
8. **Location** - Venue details with embedded map
9. **Footer** - Social links and quick navigation

### Interactive Features
- Sticky header with navigation
- Smooth scrolling to sections
- Interactive agenda tabs
- Expandable theme cards
- Contact method buttons (WhatsApp, Phone, Email)
- Responsive design for all screen sizes

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone or download the project files**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.js & Header.css
│   ├── Hero.js & Hero.css
│   ├── About.js & About.css
│   ├── Agenda.js & Agenda.css
│   ├── Themes.js & Themes.css
│   ├── CreeponPresentations.js & CreeponPresentations.css
│   ├── WhyAttend.js & WhyAttend.css
│   ├── Registration.js & Registration.css
│   ├── Location.js & Location.css
│   └── Footer.js & Footer.css
├── App.js & App.css
├── index.js & index.css
└── package.json
```

## 🎨 Customization

### Colors
The color scheme is defined in CSS variables in `src/index.css`:
- `--primary-blue`: #1e40af
- `--soft-yellow`: #fbbf24
- `--white`: #ffffff

### Content Updates
- Conference details are in the respective component files
- Contact information can be updated in the Registration and Footer components
- Venue details are in the Location component

### Styling
- All styles are in separate CSS files for each component
- Global styles and variables are in `src/index.css`
- Responsive breakpoints are defined for mobile and tablet

## 📱 Responsive Design

The landing page is fully responsive with breakpoints:
- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🔗 Contact Integration

The page includes direct contact methods:
- **WhatsApp**: Opens WhatsApp with pre-filled message
- **Phone**: Direct phone call integration
- **Email**: Opens email client with subject line
- **Online Registration**: Links to registration website

## 🚀 Performance Features

- Optimized images and assets
- Lazy loading for map iframe
- Smooth animations with CSS transitions
- Efficient React component structure

## 📄 License

© 2025 ADDONS-i Digital. All rights reserved.

## 🤝 Support

For technical support or questions about the conference:
- **Phone**: 9665014700 / 9665014600
- **Email**: addonsidigital@gmail.com
- **Website**: www.addonsi.com

---

**Educontech-25** - Maharashtra State Level Conference on Education–Content–Technology–AI Integration & Business 