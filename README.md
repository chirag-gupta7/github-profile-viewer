# GitHub Profile Viewer

![GitHub profile viewer preview](./preview.png)

React + TypeScript app for viewing GitHub profiles, repositories, language stats, and contributions.

## Features

- Search GitHub users by username
- Profile card (avatar, bio, location, followers, following)
- Repository grid with stars, forks, language, updated date
- Repo search/filter and sorting (stars, forks, updated)
- Language distribution pie chart (Chart.js)
- Contribution calendar visualization (public third-party endpoint)
- Pin favorite profiles (in-memory session only)
- GitHub-like dark theme and responsive layout
- Rate-limit-aware API error handling with optional PAT input

## Tech Stack

- React + TypeScript + Vite
- GitHub REST API
- Chart.js (`react-chartjs-2`)

## Run

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Notes

- Optional token input raises GitHub API request limits.
- Contribution calendar uses a public endpoint:
  - `https://github-contributions-api.jogruber.de/v4/:username?y=last`
- Pinned favorites reset on page refresh by design (in-memory storage).
