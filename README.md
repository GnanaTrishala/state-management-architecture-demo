# State Management Architecture Demo

A production-grade, highly-scalable **State Management Dashboard** demonstrating architectural best practices in React and **Redux Toolkit (RTK)**. The platform is designed to show how to build clean, feature-sliced, asynchronous-resilient state managers incorporating:
- Multi-feature Redux slices (`auth`, `user`, and `theme`).
- Asynchronous API queries and simulations using `createAsyncThunk`.
- Dynamic style bindings linking state changes directly to document CSS root variables.
- Interactive **Live Redux Store Visualizer** displaying the store tree in real-time.

---

## Architectural Layout

The codebase utilizes a modern **Feature-based Slice** directory pattern, separating concerns per domain:

```mermaid
graph TD
    subgraph UI View Components
        App[App Core shell] -->|Renders widgets| Dashboard[Dashboard Grid Layout]
        Dashboard --> AuthPanel[Auth Widget]
        Dashboard --> UserProfile[User Profile Widget]
        Dashboard --> ThemeSelector[Theme customizer Selector]
        Dashboard --> StoreVisualizer[Live JSON Store Inspector]
    end

    subgraph Redux App Store Layer
        StoreProvider[Redux Provider] -->|Injects store context| App
        StoreVisualizer -->|Subscribes to changes| Store[Central Redux Store]
        
        Store -->|Combine Reducers| AuthSlice[Auth Slice]
        Store -->|Combine Reducers| UserSlice[User Slice]
        Store -->|Combine Reducers| ThemeSlice[Theme Slice]
    end

    subgraph Operations & Side-Effects
        AuthPanel -->|Dispatch loginUser| AuthThunk[Auth Thunk Simulator]
        UserProfile -->|Dispatch fetchUserProfile| UserThunk[User REST Thunk]
        ThemeSelector -->|Dispatch toggleTheme / setPrimaryColor| ThemeSlice
        
        UserThunk -->|HTTP GET Request| ExternalAPI[JSONPlaceholder API]
    end

    ThemeSlice -->|Side-effect: binds classes| BodyElement[HTML Body Class Injections]
```

### Asynchronous Thunk Lifecycle Sequence
When the user selects a profile to fetch, the following sequence details the Redux state transitions:

```mermaid
sequenceDiagram
    autonumber
    actor User as Client Dashboard
    participant UserSlice as User Profile Slice
    participant Thunk as Async Thunk (fetchUserProfile)
    participant Store as Redux Store
    participant API as JSONPlaceholder API

    User->>Store: Dispatch fetchUserProfile(userId)
    Store->>UserSlice: Action: fetchUserProfile.pending
    UserSlice->>UserSlice: Update state: loading = true, error = null
    Store-->>User: Render Loading Skeleton
    Store->>Thunk: Execute async fetch operation
    Thunk->>API: HTTP GET /users/:id
    alt Response Status 200 OK
        API-->>Thunk: Return user metadata JSON
        Thunk->>Store: Action: fetchUserProfile.fulfilled (payload)
        Store->>UserSlice: Merge payload into state.profile, loading = false
        Store-->>User: Render profile details card
    else Response Status 404 / Connection Error
        API-->>Thunk: Return non-OK status code
        Thunk->>Store: Action: fetchUserProfile.rejected (error payload)
        Store->>UserSlice: Set state.error = errorMessage, loading = false
        Store-->>User: Render Retry alert banner
    end
```

---

## Features

- **Decoupled Feature Folder Structure**: Organizes logic by domain (`auth`, `user`, `theme`), making adding features simple and scalable.
- **Dynamic Accent customizer**: Switches dark/light mode and accent colors (Indigo, Emerald, Rose, Amber) in Redux, dynamically injecting classes onto `document.body` that override CSS variables in real time.
- **REST Async API Thunk Calls**: Fetches metadata dynamically from the public `JSONPlaceholder` API using `createAsyncThunk`, mapping pending/fulfilled/rejected events.
- **Error Outage Simulation**: Selecting "Force 404 Error" triggers a rejected thunk call to test and demonstrate error banners and retry states.
- **Authentication Guard Locks**: Profile controls are blurred behind a lock overlay until successful auth is received, demonstrating auth guards.
- **Live Store Inspector Visualizer**: Renders the complete, live JSON representation of the store tree directly on the UI panel, making evaluating store states frictionless without opening browser developer tools.
- **Polished Glassmorphism Dashboard**: Fully responsive layouts styled with curated HSL variable sets, skeleton outlines, and CSS transitions.

---

## Project Structure

```text
state-management-architecture/
├── package.json                    # Package dependancies and scripts
├── vite.config.js                  # Vite compiler configurations
├── index.html                      # HTML Mountpoint
├── README.md                       # Documentation Reference
└── src/
    ├── App.jsx                     # Layout shell injecting body themes
    ├── main.jsx                    # React mountpoint wrapped inside Redux Provider
    ├── index.css                   # Custom global CSS variables stylesheet
    ├── app/
    │   └── store.js                # Central Redux store aggregator
    ├── components/
    │   └── StoreVisualizer.jsx     # Live JSON store viewer panel
    └── features/
        ├── auth/
        │   ├── authSlice.js        # Auth state slices & login simulator
        │   └── AuthPanel.jsx       # Login controls and session token display
        ├── theme/
        │   ├── themeSlice.js       # Themes customizer slices
        │   └── ThemeSelector.jsx   # Toggle switches and color chips
        └── user/
            ├── userSlice.js        # REST API thunks & profile mutations
            └── UserProfile.jsx     # Profile display, skeletons, and edit forms
```

---

## Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+)

### Setup Steps
1. Navigate to the root directory:
   ```bash
   cd "C:\Users\GNANA TRISHALA SURI\Downloads\state-management-architecture"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Launch the application in development mode:
   ```bash
   npm run dev
   ```
   *Open http://localhost:5173 in the browser to interact with the application.*

4. Verify compilation check:
   ```bash
   npm run build
   ```
   *Compiles static build files into `dist/` with zero errors.*
