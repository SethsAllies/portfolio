# KreekCraft Universe — Advanced YouTuber Fan Website

A highly interactive, feature-rich fan website concept for **KreekCraft** with a modern UI, gamified engagement, local persistence, and creator-community focused tools.

> Disclaimer: This is an unofficial fan project and not affiliated with KreekCraft.

## ✨ Feature Set ("All Possible" Practical Front-End Features)

### 1) Real-Time Style Dashboard
- Simulated live subscriber counter.
- Simulated live total views counter.
- Hype meter with fan rank progression (`Rookie` → `Pro Fan` → `Legend`).
- Action buttons for hype boosts and random KreekCraft facts.

### 2) Deep Personalization
- Theme toggle (dark/light mode) with persistence.
- Accent color picker that updates the site’s visual identity.
- Fan username profile with welcome messaging.
- Adjustable notification cadence.

### 3) Video Explorer System
- Search by title or category.
- Category filtering (`All`, `Roblox`, `Horror`, `Challenges`).
- Responsive card layout.
- Direct YouTube search integration per card.

### 4) Stream Hub & Scheduling
- Countdown timer to next stream.
- Watch party scheduler with datetime + topic.
- Remove scheduled parties.
- Local persistence in `localStorage`.

### 5) Polling + Visualization
- Interactive stream content poll.
- Vote buttons with instant bar chart rendering on `<canvas>`.

### 6) Community Fan Wall
- Post fan messages.
- Timestamped posts.
- Message deletion controls.
- Local data retention with post capping for lightweight storage.

### 7) Gamification Layer
- Daily fan quest list.
- Manual/automatic quest completion from actions.
- Quest progress tracker.
- Persistent completion state.

### 8) UX Enhancements
- Toast notifications for major actions.
- Responsive layouts for desktop/mobile.
- Glassmorphism-inspired UI sections.

---

## 🧱 Tech Stack
- **HTML5** (semantic sections)
- **CSS3** (variables, gradients, responsive grid, theming)
- **Vanilla JavaScript** (state, rendering, localStorage, interaction logic)

No build system or framework required.

---

## 📁 Project Structure

- `index.html` — Page layout and all UI sections.
- `styles.css` — Complete styling system, themes, and responsive behavior.
- `script.js` — Interactive logic and feature orchestration.
- `README.md` — Documentation and usage guide.

---

## 🚀 Run Locally

### Option A: Simple static server (recommended)
```bash
python3 -m http.server 4173
```
Then open:
- `http://localhost:4173`

### Option B: Open directly
- Double-click `index.html` in a browser.

---

## 🧪 Interaction Checklist
After launching, try this sequence:
1. Click **Boost Hype Meter** several times and watch rank upgrades.
2. Click **Show Random Kreek Fact**.
3. Set your username + color + notification interval and save.
4. Filter videos and use search together.
5. Schedule and remove a watch party.
6. Vote in poll and watch chart bars change.
7. Post to Fan Wall and delete a post.
8. Complete quests and verify progress updates.
9. Refresh the page and confirm persisted settings/data.

---

## 🔐 Persistence Model
All dynamic user data is stored in browser `localStorage`, including:
- Theme and accent preferences.
- Username.
- Hype value.
- Watch parties.
- Fan wall posts.
- Quest completion state.
- Notification interval.

No backend/database is required for this demo.

---

## 🛣 Potential Next Upgrades
- Real YouTube Data API integration for true live metrics.
- Backend auth + cloud sync for cross-device fan profiles.
- Multi-user real-time fan wall (WebSocket).
- Stream event calendar export (ICS).
- PWA support + offline caching.
- Accessibility pass (ARIA expansion, focus maps, keyboard shortcuts).

---

## 📜 License
This project is provided for educational/demo purposes.
