<p align="center">
  <img src="https://user-images.githubusercontent.com/71520844/215219185-eee15959-3110-42c1-b758-9fed3109a5c0.png" alt="Campus Queries" width="260">
</p>

# Campus Queries

**One campus helpdesk for every complaint, query and lost item. Built and shipped in 24 hours.**

[**Live demo → campus-queries.vercel.app**](https://campus-queries.vercel.app)

Campus Queries gives a college one place to report and track problems and lost property. Students sign in with their campus account. They file a mess complaint, a broken projector or a lost ID card in under a minute, then watch it move from **Pending → In Progress → Resolved**. Admins triage everything from a single dashboard. No more WhatsApp groups and notice boards.

## What it does

- **Problem reporting.** Eight categories: technical, academics, food (mess/canteen), accommodation, maintenance, clubs, classrooms and other. Rich-text descriptions with a 60-character minimum, so every report can be acted on.
- **Status tracking.** Each query carries a `pending` / `inprogress` / `resolved` status. Students can sort by status, name or title.
- **Lost & Found.** Report a found item with photos, category, location and a contact number. Report a lost item the same way.
- **Admin-only views.** Found-item listings are visible only to the admin account. Claims stay controlled and finders stay private.
- **Identity built in.** Firebase Auth sign-in. The student's USN is read from their campus email and pre-filled on every form.
- **Mobile-first.** Phones get compact card lists. Desktops get sortable data grids.
- **Blogs & announcements.** A blog feed for campus notices.

## How it works

```mermaid
flowchart LR
  S[Student browser] -->|sign in| A[Firebase Auth]
  S -->|React Admin UI| R[CRUD resources<br/>problems · found · lost · blogs]
  R -->|react-admin-firebase<br/>data provider| F[(Cloud Firestore)]
  R -->|image uploads| ST[(Firebase Storage)]
  AD[Admin] -->|triage + status updates| R
  F -->|live lists| S
```

The whole app is a single-page React Admin client. `react-admin-firebase` maps each React Admin resource (`problems`, `found`, `lost`, `users`, `comments`, `Blogs`) to a Firestore collection. There is no custom backend to run. Auth, data and file storage are all Firebase, so the app runs on free tiers.

| Path | What lives there |
| --- | --- |
| `src/App.js` | Admin shell: wires the resources, custom login, layout and dashboard |
| `src/posts.js` | Problems, Lost and Found screens (list / show / create / edit) |
| `src/Dashboard.js` | Landing dashboard with a personal greeting |
| `src/CustomLoginPage.js` | Branded email/password login |
| `src/utils/usn.js` | Reads the USN from a campus email (unit-tested) |
| `src/FIREBASE_CONFIG.js` | Firebase web config. Swap in your own project |

## Quickstart

You need Node 18 or newer.

```bash
git clone https://github.com/myselfshravan/CampusQueries.git
cd CampusQueries
npm install --legacy-peer-deps
npm start            # dev server on http://localhost:3000
```

Other commands:

```bash
npm run test:ci      # unit tests, run once (what CI runs)
npm run build        # production bundle in build/
```

To use your own backend, create a Firebase project. Enable Email/Password auth, Firestore and Storage. Then paste its web config into `src/FIREBASE_CONFIG.js` and the inline configs in `src/posts.js` and `src/Calculator.js`. Firebase web configs are public identifiers, not secrets. Lock your data down with Firestore security rules.

## Tech stack

- **React 18** + **React Admin 4** (Material UI)
- **Firebase**: Auth, Cloud Firestore, Storage, through `react-admin-firebase`
- **Create React App** (`react-scripts` 5) for build and tests
- Deployed on **Vercel**. A `firebase.json` is included for Firebase Hosting too.

## Origin

Built in a 24-hour college hackathon as "Campus Connect: Lost & Found". It grew into a full campus queries portal.

## Roadmap

- Location pins on a map for lost and found items
- Notifications when a matching item is reported
- Role-based admin through Firebase custom claims, replacing the hard-coded admin email
- Remove the unused landing-template assets under `src/common/` to slim the repo
