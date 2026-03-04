# Copilot Session Context — React Learning Project

> This file captures the full context of this learning project.
> If you lose your Copilot session, open this file and paste the following prompt to resume:
> **"Read COPILOT_CONTEXT.md and continue from where we left off."**

---

## About the Learner

- **Experience**: 0 frontend experience, but understands how the web works at a high level
- **Background**: Has technical knowledge (knows server-side concepts, how browsers work conceptually)
- **Goal**: Learn React from scratch in a structured, step-by-step manner
- **Learning style**: Hands-on, detailed lessons with examples, assessments after each phase before moving on

---

## Project Structure

```
react-learning-project/
├── LEARNING_PLAN.md              ← Full 15-phase plan with status tracking (85 days)
├── COPILOT_CONTEXT.md            ← THIS FILE — resume context
├── package.json
├── public/
│   └── index.html
├── src/
│   ├── App.js
│   ├── index.js
│   ├── components/
│   │   └── index.js
│   └── styles/
│       └── App.css
└── lessons/
    └── phase-1-frontend-fundamentals/
        ├── 1.1-what-is-frontend.md
        ├── 1.2-core-technologies.md
        ├── 1.3-modern-frontend-concepts.md
        ├── 1.4-web-storage-and-sessions.md
        └── assessment.md
```

---

## The Learning Plan (15 Phases)

> **Tracker lives in one place only → [LEARNING_PLAN.md](./LEARNING_PLAN.md)**
> Always update status there. Do not duplicate the table here.

---

## Current Status

> **Always check [LEARNING_PLAN.md](./LEARNING_PLAN.md) for the live tracker.**
> Update the Completion Tracker table there whenever a phase or assessment is marked done.

---

## How Each Phase Works

1. **Copilot creates lesson files** (detailed .md files with explanations, diagrams, code examples)
2. **Learner reads the lessons** at their own pace
3. **Learner completes the assessment** in the assessment.md file (writes answers directly in the file)
4. **Learner shares answers** with Copilot for review
5. **Copilot reviews**, corrects mistakes, explains gaps
6. **Once passed** → Copilot creates next phase lessons
7. **Rule**: Never skip ahead — complete the assessment before moving on

---

## Copilot Instructions for Resuming

When resuming this session, here is what to do:

1. **Read this file** to understand the project and current state
2. **Check LEARNING_PLAN.md** to see the full plan and current status markers
3. **Check the current phase's assessment.md** to see if the learner has filled in their answers
4. **Continue from where the learner left off:**
   - If assessment not done: prompt learner to complete it
   - If assessment done: review answers, mark phase complete, create next phase's lesson files
5. **When creating lessons**, follow this style:
   - Detailed, beginner-friendly explanations
   - ASCII diagrams to visualize concepts
   - Real-world analogies
   - Code examples with inline comments
   - React-relevance callouts (how the concept connects to React)
   - "What's Next?" link at the bottom
6. **Lesson files go in**: `lessons/phase-X-topic-name/X.Y-lesson-name.md`
7. **Assessment files go in**: `lessons/phase-X-topic-name/assessment.md`
8. **After each phase is completed**, update `LEARNING_PLAN.md` to change ⬜ → ✅ for that phase and its assessment

---

## Learner's Preferences & Decisions

- Lessons should be **comprehensive and detailed** — the learner prefers depth over brevity
- Use **status emojis** (⬜ 🟡 ✅) consistently throughout files for progress tracking
- **Assessments are mandatory** before moving to the next phase
- Assessment format: mix of conceptual questions, scenario-based questions, and hands-on coding tasks
- Include **scoring guide** at the end of each assessment
- The learning plan includes: Frontend basics → JavaScript → TypeScript → Framework comparison (React vs Angular vs Vue — with Angular coverage) → React → Advanced React → Projects → Testing → Deployment
- Lessons should have **navigation links** (What's Next) connecting them in sequence

---

## Technologies to Cover (in order)

1. Frontend fundamentals (no framework)
2. JavaScript (ES6+)
3. TypeScript
4. React (with TypeScript)
5. React Router
6. State Management (Context API, Redux Toolkit, Zustand)
7. API Integration (Fetch, Axios, React Query / TanStack Query)
8. Testing (Jest, React Testing Library, MSW)
9. Deployment (Vercel, Netlify, GitHub Actions)
10. Next.js (introduction)
