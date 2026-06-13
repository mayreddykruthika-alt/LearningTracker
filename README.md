# 📚 Learning Progress Dashboard

A **semester-end FED-UI academic project** built with React.js + Vite + Tailwind CSS.
Students can track their learning progress across courses — add, edit, delete, filter, and visualise progress.

---

## 🗂 Folder Structure

```
learning-progress-dashboard/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx              ← React entry point
    ├── App.jsx               ← Routes + CourseProvider wrapper
    ├── index.css             ← Tailwind + global styles
    │
    ├── context/
    │   └── CourseContext.jsx  ← Context API + localStorage
    │
    ├── components/
    │   ├── Navbar.jsx         ← Responsive top nav
    │   ├── CourseForm.jsx     ← Reusable Add/Edit form
    │   ├── CourseCard.jsx     ← Card with edit/delete/complete
    │   └── ProgressBar.jsx   ← Animated progress bar
    │
    └── pages/
        ├── Dashboard.jsx      ← Stats + recent courses
        ├── AddCourse.jsx      ← Add new course page
        ├── CourseHistory.jsx  ← Search + filter all courses
        └── ProgressOverview.jsx ← Visual progress bars
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js v18 or higher
- npm v9 or higher

### Steps

```bash
# 1. Clone or download the project folder
cd learning-progress-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open your browser at:
#    http://localhost:5173
```

---

## 🏗 Build for Production

```bash
npm run build
# Output will be in the /dist folder
```

---

## ☁️ Deploy to Vercel

### Option A — Vercel CLI (Recommended)

```bash
# Install Vercel CLI globally
npm install -g vercel

# Inside the project folder
vercel

# Follow the prompts:
# ✔ Set up and deploy → yes
# ✔ Which scope? → your account
# ✔ Link to existing project? → No
# ✔ Project name → learning-progress-dashboard
# ✔ In which directory is your code located? → ./
# ✔ Override settings? → No

# Vercel auto-detects Vite and deploys ✅
```

### Option B — Vercel Dashboard (Drag & Drop)

1. Run `npm run build` locally.
2. Go to [vercel.com](https://vercel.com) → New Project.
3. Import your GitHub repo **or** drag the `/dist` folder into the Vercel dashboard.
4. Vercel sets the build command (`vite build`) and output dir (`dist`) automatically.
5. Click **Deploy** — done!

---

## 🧠 Key Concepts (Viva Quick Reference)

| Concept | Where in code |
|---|---|
| **React Router** | `App.jsx` — `<Routes>` + `<Route>` |
| **Context API** | `CourseContext.jsx` — `createContext`, `Provider`, `useContext` |
| **useState** | Every component — form fields, edit toggle, search, sort |
| **localStorage** | `CourseContext.jsx` — `useEffect` saves on every change |
| **CRUD** | `addCourse`, `updateCourse`, `deleteCourse` in context |
| **Controlled form** | `CourseForm.jsx` — `value` + `onChange` on every input |
| **Conditional rendering** | `CourseCard.jsx` — edit mode vs view mode (`{editing ? … : …}`) |
| **Props** | `CourseCard`, `ProgressBar`, `CourseForm` — all receive props |
| **Component-based architecture** | Each UI piece is its own `.jsx` file |
| **Responsive design** | Tailwind `sm:`, `md:` breakpoint classes throughout |

---

## 🎨 Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI library |
| Vite 5 | Build tool / dev server |
| React Router DOM v6 | Client-side routing (SPA) |
| Tailwind CSS v3 | Utility-first styling |
| Context API | Global state management |
| localStorage | Data persistence (no backend) |

---

## ✅ Features

- ➕ Add a course (name, category, progress %, status, notes)
- ✏️ Edit any course inline
- 🗑 Delete a course with confirmation
- ✅ Mark a course as Completed (auto-sets progress to 100%)
- 🔍 Search courses by name or notes
- 🏷 Filter by category
- 📊 Visual progress bars with colour coding
- 💾 All data saved in `localStorage` (persists on page refresh)
- 📱 Fully responsive (mobile + desktop)
