# Jobsspider — Architecture Blueprint

> Single source of architectural truth for **Jobsspider**.

## 1. Full Tree Hierarchy

```text
Jobsspider/
├── ARCHITECTURE.md                 # Architectural blueprint & lookup matrix
├── netlify.toml                    # Netlify deployment config
├── backend/                        # Node.js + Express + MongoDB (Mongoose) REST API
│   ├── app.js                      # Express app & route registration
│   ├── db/mongo.js                 # Mongoose schemas, counters & Indian seed data
│   ├── middleware/authMiddleware.js
│   └── routes/                     # Auth, admin, companies, jobs, userinterface, AI endpoints
└── frontend/                       # React 18 + MUI v6 + Redux + React Router SPA
    └── src/
        ├── App.js                  # Top-level routes (public, user login, admin)
        ├── pages/
        │   ├── HomePage.js         # Landing page (Hero, Trending, Companies, Reviews, Employers, App, Resume)
        │   ├── ai/                 # AI Career Copilot (resume match, cover letter, interview prep, chat)
        │   └── jobs/               # Job search, filter cards, job details, and My Jobs dashboard
        ├── components/
        │   ├── admin/              # Admin title & shared helpers
        │   └── userinterface/      # Header, SearchJobs, TrendingJobs, ScrollComponent, Reviews, TwoPeopleHire, DownloadJobsSpider, GetResumeHelp, Footer
        ├── admin/                  # Admin & company management portals
        ├── userinterface/          # Filter page, result filter, and user login flows
        └── services/               # FetchNodeServices API client & Redux RootReducer
```

## 2. Architectural Layers

| Layer | Responsibility | Key Technologies |
| :--- | :--- | :--- |
| **Presentation** | Landing page, job search/filter, candidate reviews, employer & admin portals | React 18, Material UI (MUI v6), Slick Carousel |
| **State & Routing** | Client navigation and user session state | React Router v6, Redux |
| **API Client** | HTTP communication with backend | Axios / `FetchNodeServices.js` |
| **Backend API** | Job listings, company verification, auth, and media serving | Express, MongoDB (Mongoose) |

## 3. Data Flow & State Lifecycle

```mermaid
flowchart LR
    UI["React + MUI Pages"] -->|REST JSON| API["Express Backend"]
    API -->|Mongoose Queries| DB[("MongoDB (jobspider)")]
    UI -->|Auth State| Store["Redux Store"]
```

## 4. Feature-to-File Fast Lookup Matrix

| Feature | Key Files |
| :--- | :--- |
| **AI Career Copilot (LLM / NLP)** | `frontend/src/pages/ai/AICopilotPage.js`, `backend/routes/ai.js` |
| **Candidate My Jobs (Applied & Saved)** | `frontend/src/pages/jobs/MyJobsPage.js`, `backend/routes/userinterface.js` |
| **Home Page & Layout** | `frontend/src/pages/HomePage.js`, `frontend/src/components/userinterface/Header.js`, `ScrollReveal.jsx`, `Footer.js` |
| **Hero & Job Search** | `frontend/src/components/userinterface/SearchJobs.js`, `SearchBarComponent.js` |
| **Trending & Company Cards** | `frontend/src/components/userinterface/TrendingJobsComponent.js`, `ScrollComponent.js`, `JobComponent.js` |
| **Candidate Reviews (Human Portraits)** | `frontend/src/components/userinterface/UserReviewComponent.js`, `ReviewComponent.js`, `ReviewScroll.js` |
| **Employer Hiring Banner** | `frontend/src/components/userinterface/TwoPeopleHireComponent.js` |
| **Resume Coaching & App Promo** | `frontend/src/components/userinterface/GetResumeHelp.js`, `DownloadJobsSpider.js` |
