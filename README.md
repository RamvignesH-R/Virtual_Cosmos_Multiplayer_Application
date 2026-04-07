# Virtual Cosmos Multiplayer Application 🌌

Virtual Cosmos is a massively scalable, pure 2D social web application built over a stable continuous Node.js socket environment. 
Designed around a custom frontend physics loop instead of reliance on heavy React render-reconciliation, it presents an ultra-smooth, 60fps dynamic camera environment with absolute coordinate bindings.

## 🚀 Key Features
- **Extensive 2D World Mapping:** An immersive 3000x3000px coordinate system natively populated with over 350 seeded interactive elements (Oaks, Pines, Shrubbery) utilizing dynamic Y-axis Z-sorting logic.
- **Hardware Physics Viewport:** The client operates an explicit `requestAnimationFrame` loop isolating expensive style recalculations natively for pixel-perfect WASD character movement tracking and camera panning.
- **Advanced Proximity Messaging:** Utilizes Socket.io to continually run real-time Euclidean distance calculations on all connected inhabitants. Walking within a *150px* radius of any entity triggers a Secure Chat Link UI.
- **Customizable Avatar WebRig:** Exclusively hand-coded layered structural SVG architecture supporting CSS-synced swinging limb animations and complex customizable apparel (dress layouts, flowing vector hairstyles, outfit tinting).
- **Global Sonar Tracker:** Actively plots mathematical world telemetry across a compressed radar UI element to effortlessly locate connected participants cross-map.

## 💻 Technical Infrastructure
**Frontend:**
- React (Vite)
- Tailwind CSS
- Socket.io-client
- Lucide React (UI Iconography)

**Backend:**
- Node.js & Express
- Socket.io (WebSocket configurations)
- MongoDB & Mongoose 

---

## ⚙️ Initializing & Running Local Environment

The architecture requires both a local server environment and an active frontend React compilation server pointing toward each other.

### 1. Repository Setup
First, pull the application source directly from the repository.
```bash
git clone https://github.com/RamvignesH-R/Virtual_Cosmos_Multiplayer_Application.git
cd Virtual_Cosmos_Multiplayer_Application
```

### 2. Backend Initialization
The Node.js server maintains robust socket coordination, room states, and database tracking. 

Navigate to the `backend` boundary and install required Node modules:
```bash
cd backend
npm install
```
Start the application server (Defaults to Port 5000):
```bash
node server.js
```
*(If choosing to persist metrics directly to MongoDB rather than running in simple-memory, construct a `.env` in this directory containing a `MONGODB_URI` string.)*

### 3. Frontend Initialization
The client renders the web GUI natively targeting localhost using Vite.

Open a new adjacent terminal, and navigate directly into the `frontend` container:
```bash
cd frontend
npm install
```
Launch the Vite React development matrix (Defaults to Port 5173):
```bash
npm run dev
```

### 4. Application Linkage
Open your modern web browser (Edge/Chrome/Brave) and resolve:
`http://localhost:5173/`

Input a citizen codename, finalize your avatar cosmetics, and initialize a deployment into the universe. To observe 2D physics and socket networking immediately, simply open an adjacent browser tab with a separate identity and witness real-time tracking across the Global Radar.
