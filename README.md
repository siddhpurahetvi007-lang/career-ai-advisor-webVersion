# CareerAI Advisor

Offline-first web app for engineering and tech career guidance. Students can match skills to roles, explore 20 engineering branches, take a career quiz, build weekly study plans, and practice interview questions — all in the browser, with no backend or API keys.

**Live repo:** [siddhpurahetvi007-lang/career-ai-advisor-webVersion](https://github.com/siddhpurahetvi007-lang/career-ai-advisor-webVersion)

## Features

| Screen | What it does |
| --- | --- |
| **Dashboard** | Overview of last skill analysis, saved favorites, and shortcuts into matching, quiz, and fields. |
| **Skill match** | Paste your stack (languages, tools, coursework). The matcher scores you against career skill lists and returns the top 8 fits, plus matched vs missing skills. |
| **Career quiz** | 10 preference questions. Answers score toward career IDs and surface ranked recommendations. |
| **Engineering fields** | Browse 20 branches (CSE, IT, AI/ML, Mechanical, Civil, ECE, Robotics, and more) with core subjects, skills, languages, and typical paths. |
| **Career detail** | Companies, hackathons, competitions, roadmaps, project ideas, and personal notes for a selected role. |
| **Favorites** | Star careers and keep notes for later. |
| **Planner** | Generate a 4–8 week checklist from a career roadmap, mark tasks done, export as text. |
| **Interview prep** | Expandable Q&A for general, technical, and role-style prompts. |
| **Settings** | Font scale, replay onboarding, export JSON backup, or clear local data. |

Progress (favorites, notes, checklists, plans, last analysis) is saved in `localStorage` under `career_ai_advisor_state_v1`. Nothing is sent to a server.

Skill matching is a local token overlap against curated skill lists — it is not a live LLM call.

## Tech stack

- [Next.js](https://nextjs.org/) 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4
- [Lucide](https://lucide.dev/) icons
- `canvas-confetti` for quiz completion

Node.js 18+ is recommended.

## Getting started


Open https://bucolic-starship-b6f7d1.netlify.app/

## Project structure

```
src/
  app/                 # Root layout, metadata, home page
  components/          # Screens, nav, modals, galaxy background
  context/AppContext.tsx   # Tabs, matching, favorites, plans, persistence
  data/
    careers.ts         # Role profiles, skills, companies, events
    engineeringFields.ts
    quiz.ts
    roadmaps.ts
    projects.ts
    insights.ts
  types/index.ts
```

`AppProvider` in `src/context/AppContext.tsx` is the single client store. Screens live as components; the home page (`src/app/page.tsx`) switches them by `activeTab`.

## How matching works

1. Input is split on spaces, commas, slashes, and semicolons.
2. Each career skill is compared with those tokens (substring match, case-insensitive).
3. Match % = unique matched skills / required skills.
4. Results with 0% are dropped; the rest are sorted and the top 8 are shown.

Presets on the Match screen (Python/ML, React, iOS, DevOps, embedded) are shortcuts into the same engine.

## Data you can extend

| File | Edit to add |
| --- | --- |
| `src/data/careers.ts` | New roles, skill lists, company/hackathon links |
| `src/data/engineeringFields.ts` | Branch overviews and curricula |
| `src/data/quiz.ts` | Questions and `scores` maps (career id → weight) |
| `src/data/roadmaps.ts` | Phase lines used by the planner |
| `src/data/projects.ts` | Project ideas on career detail |
| `src/data/insights.ts` | Getting-started and interview copy |

Keep career `id` values consistent across quiz scores, roadmaps, and career records.

## Privacy

- No authentication and no remote database.
- Clearing site data or using **Settings → reset** removes saved progress.
- Export JSON from Settings if you want a backup.

## License

Private student project unless you add a license file.
