# AFCAT Command Prep Engine 🚀

A commercial-grade, fully interactive AFCAT Preparation Platform featuring **720+ MCQs** extracted from authentic Previous Year Papers (2022–2025), **10 Full-Length Timed Mock Tests**, and comprehensive step-by-step solution derivations.

![AFCAT Command Prep Engine](https://raw.githubusercontent.com/SinghAnsh07/afcat/main/public/preview.png)

---

## ✨ Features

- **🎯 720+ Real PYQs & Practice MCQs**:
  - Extracted from `AFCAT Solved Papers (2022, 2023, 2024, 2025)`.
  - Enriched metadata: Subject, Topic, Subtopic, Difficulty, AFCAT Shortcuts, Common Mistakes, and Exam Mindset derivations.
- **📝 10 Full Timed Mock Exams**:
  - Authentic 100-Question, 300-Mark, 120-Minute AFCAT exam player.
  - Section switcher (English, General Awareness, Reasoning & Military Aptitude, Numerical Ability).
  - Post-test scorecard with target cutoff comparison, percentile estimation, and question-by-question review.
- **⚡ Multiple Practice Modes**:
  - Quick Sprints (10, 20, 50, 100 Qs).
  - PYQ Solved Papers by year (2025, 2024, 2023, 2022).
  - Weak Topic Practice, Bookmarked Items, Incorrect Qs review, Endless Marathon.
  - Subject Topic Drills (English, Quant, Reasoning, GA).
- **🔍 Global Search & Multi-Faceted Filters**:
  - Real-time instant search across all 720+ questions by keyword, topic, or year.
- **💻 Ultra-Fast & Responsive UI**:
  - Vite + React + TypeScript + Tailwind CSS with dark mode aesthetics and persistent storage (`LocalStorage`/`IndexedDB`).

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/SinghAnsh07/afcat.git
   cd afcat
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the local development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000/` in your browser.

4. **Build for Production**:
   ```bash
   npm run build
   ```

---

## 🛠️ Data Pipeline & Architecture

- `scripts/parse_afcat_pdfs.py`: PDF extraction engine using PyMuPDF (`fitz`) to extract questions, options, answer keys, and explanations from raw PDFs.
- `scripts/generate_afcat_questions.py`: Supplementary question generator creating AFCAT-formatted practice sets and 10 mock blueprints.
- `scripts/enrich_question_bank.py`: Enriches explanations with option-by-option breakdowns, AFCAT shortcuts, and exam mindsets.

---

## 📄 License

MIT License. Designed & Built for AFCAT 2026 Aspirants.
