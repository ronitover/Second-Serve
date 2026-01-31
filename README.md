# Project Name : Second Serve
# Problem Statement ID : CS01SW
# Team Name : Kairos
# College Name : Dr.NSAM First Grade College


### Problem Statement : 

Building a digital platform to connect surplus food sources with NGO's for real-time redistribution and waste reduction.

Food waste and hunger coexist at alarming scales. Restaurants, caterers, and events regularly have **safe, edible surplus food**, while nearby NGOs struggle to source food in time. Today, redistribution is largely manual—dependent on phone calls, personal networks, and ad-hoc coordination—leading to delays, lack of transparency, and food expiring before it reaches people in need.

There is no real-time, intelligent system that:
- Connects surplus food donors with nearby NGOs instantly
- Accounts for **food expiry + travel feasibility**
- Enables fast, fair, and transparent pickup coordination

### Proposed Solution :

**SecondServe** is a real-time surplus-food redistribution platform that digitally connects **food donors** with **NGOs** based on proximity, food expiry, and pickup feasibility.

The platform enables:
- Donors to quickly log surplus food with key safety details
- Automatic matching with nearby NGOs using distance + expiry logic
- Live NGO notifications for new donation opportunities
- First-come-first-serve acceptance to ensure speed and fairness

The result: **edible food reaches NGOs before it expires**, reducing waste and increasing social impact.

---

## 🚀 Innovation & Creativity

SecondServe goes beyond a simple listing platform by introducing:

- **Time-aware matching**: NGOs are filtered not just by distance, but by whether they can realistically reach the food before expiry
- **Real-time acceptance model**: The first NGO to accept a donation secures it; others are automatically rejected, eliminating conflicts
- **Dual live dashboards**: Donors see acceptance status in real time, while NGOs receive instant in-app alerts
- **Scalable role-based architecture**: Separate donor and NGO flows designed for future expansion (volunteers, analytics, audits)

This approach mirrors real-world logistics systems (e.g., food delivery platforms) but is repurposed for **social good**.

---

## 🧠 Technical Complexity & Stack

SecondServe is a **full-stack, production-style MVP** with real backend logic and external API integrations.

**Frontend**
- Vite + React 19 with React Router 7
- Tailwind CSS for responsive UI
- Google Maps (Places, Geocoding, Directions)

**Backend**
- Node.js + Express REST API
- Supabase (PostgreSQL) as managed backend
- JWT-based authentication and role-based access
- bcrypt for secure password hashing

**Core Logic**
- Multi-row donation creation from a single submission
- Distance and ETA calculation using Google Distance Matrix
- Expiry-aware filtering (travel time < remaining shelf life)
- Polling-based real-time status updates

The project balances **algorithmic logic**, **API orchestration**, and **frontend UX** within hackathon constraints.

---

## 🌍 Usability & Impact

SecondServe is designed to be **fast, intuitive, and inclusive**:

- Minimal steps for donors to log surplus food
- NGOs receive clear, actionable notifications
- Live expiry countdowns help NGOs make informed decisions
- Visual maps and ETAs reduce coordination friction

**Impact potential**:
- Reduces food waste at the source
- Increases meal availability for NGOs
- Encourages responsible surplus handling by businesses
- Scales across cities with minimal operational overhead

The platform transforms surplus food from a liability into an **immediate opportunity for impact**.

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js (v18+ recommended)
- Supabase project (PostgreSQL)
- Google Maps API key (Places + Distance Matrix)

---

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Create a `.env` file:
```env
VITE_API_URL=http://localhost:5001
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_key
```

---

### Backend Setup
```bash
cd backend
npm install
npm run dev
```

Create a `.env` file:
```env
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
GOOGLE_MAPS_API_KEY=your_google_maps_key
```

---

### Notes
- Ensure required Supabase tables exist (see schema section below)
- Google Maps key is optional but recommended for accurate matching
- Without Distance Matrix, matching still works but without ETA filtering

---

*Built with the goal of turning surplus food into shared meals, not waste.* 
