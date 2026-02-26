# PathWise - Career Guidance & Counseling Platform

A full-featured career guidance web application built with React.

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open** http://localhost:3000

## 🔐 Demo Accounts

| Role    | Email                      | Password    |
|---------|----------------------------|-------------|
| Student | student@pathwise.com       | student123  |
| Admin   | admin@pathwise.com         | admin123    |

> You can also click the **Quick Demo Access** buttons on the login page.

## ✨ Features

### Student Features
- **Dashboard** - Personalized career overview with recommendations
- **Career Explorer** - Browse 8+ career paths with detailed insights
  - Filter by category, search by name
  - View salary, growth rate, required skills
  - Save favorite careers to profile
  - Detailed career modal with roadmap
- **Counselors** - Find and book sessions with experts
  - Filter by specialty
  - 3-step booking flow (date → time → topic)
  - Session confirmation with notifications
- **Resources** - Access learning materials
  - Videos, guides, workshops, webinars
  - Filter by type, track access
- **Profile** - Manage your career journey
  - Edit personal information
  - View saved careers
  - Track booked sessions
  - Notification & privacy settings

### Admin Features
- **Overview Dashboard** - Platform analytics
  - Weekly activity chart
  - Top career paths tracking
  - Platform health metrics
  - Session management
- **Sessions Management** - View and approve sessions
- **Counselor Management** - Manage counselor profiles
- **Content Management** - Manage career resources

## 🎨 Design System
- Dark theme with neon accents
- Font: Syne (display) + DM Sans (body)
- Color palette: Cyan, Purple, Pink, Yellow, Green
- Fully responsive (mobile, tablet, desktop)
- Smooth animations and transitions

## 🛠 Tech Stack
- React 18
- React Router v6
- React Context API (state management)
- CSS custom properties (design tokens)
- No external UI libraries

## 📁 Project Structure
```
src/
├── context/
│   └── AppContext.js       # Global state management
├── data/
│   └── mockData.js         # Mock data for all features
├── components/
│   ├── Layout.js            # App shell with sidebar
│   └── Layout.css
├── pages/
│   ├── LoginPage.js/css     # Auth page
│   ├── UserDashboard.js/css # Student dashboard
│   ├── AdminDashboard.js/css # Admin panel
│   ├── CareerExplorer.js/css # Career browsing
│   ├── CounselorsPage.js/css # Booking system
│   ├── ResourcesPage.js/css  # Learning materials
│   └── ProfilePage.js/css   # User profile
└── App.js + App.css          # Root + global styles
```
