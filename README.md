# AlgoAtlas

An interactive computer science learning project for exploring foundations, data structures and algorithms. Built with React, TypeScript and Vite, AlgoAtlas combines educational explanations, practical implementations and interactive visualisations.

## Running AlgoAtlas locally

AlgoAtlas currently runs locally in your browser. There is no backend, database, account or API key required. The instructions below work on Windows, macOS and Linux.

### 1. Install the prerequisites

- **Node.js:** download and install the Node.js 24 LTS release from [nodejs.org](https://nodejs.org/en/download). It is compatible with the project's current Vite and Vitest versions. The installer includes npm, the package manager used to install the project's dependencies.
- **Git (recommended):** install Git from [git-scm.com](https://git-scm.com/downloads). If you would rather download a ZIP file, Git is not required.

Open a terminal after installation (PowerShell or Command Prompt on Windows, Terminal on macOS or Linux). Check that the tools are available:

```bash
node --version
npm --version
git --version
```

If you chose not to install Git, skip the last command. If a command is not recognised, close and reopen the terminal after installing the relevant tool.

### 2. Download the project

**Option A — Clone using Git (recommended)**

Open a terminal in the folder where you would like to store the project and run:

```bash
git clone https://github.com/Joshua-Holloway/AlgoAtlas.git
cd AlgoAtlas
```

The repository is public, so you do not need a GitHub account to clone it.

**Option B — Download a ZIP (no Git required)**

1. Open the [AlgoAtlas repository](https://github.com/Joshua-Holloway/AlgoAtlas).
2. Select the green **Code** button, then **Download ZIP**.
3. Extract the ZIP file.
4. Open a terminal in the extracted `AlgoAtlas-main` folder (the folder containing `package.json`).

### 3. Install the project dependencies

From the project directory, run:

```bash
npm ci
```

This installs the dependency versions recorded in `package-lock.json`. An internet connection is required for the initial download. The generated `node_modules` directory is local to your device and should not be committed to Git.

### 4. Start the website

```bash
npm run dev
```

Vite will print a local address in the terminal, usually [http://localhost:5173](http://localhost:5173). Open that address in your browser. If the port is already in use, use the alternative address printed by Vite.

Try opening **Algorithms → Linear search** to explore the educational page and its interactive visualisation.

Keep the terminal running while using the website. Press `Ctrl+C` in the terminal to stop the server. To use AlgoAtlas again, open a terminal in the project directory and run `npm run dev`.

### 5. Updating AlgoAtlas

If you cloned the repository and have no uncommitted local changes, stop the server and run:

```bash
git switch main
git pull --ff-only origin main
npm ci
npm run dev
```

If you downloaded the ZIP instead, download and extract a fresh copy of the repository and repeat steps 3 and 4 in the new folder.

### Troubleshooting

| Problem | Solution |
| --- | --- |
| `node` or `npm` is not recognised | Install Node.js 24 LTS, then reopen your terminal. |
| `git` is not recognised | Install Git or use the ZIP download option. |
| PowerShell reports that `npm.ps1` cannot be loaded because script execution is disabled | Use Command Prompt instead, or run `npm.cmd ci` and `npm.cmd run dev` in PowerShell. There is no need to change your security settings. |
| npm cannot find `package.json` | Check that the terminal is open in the AlgoAtlas project directory. |
| Dependency installation reports an unsupported Node.js version | Check `node --version` and switch to Node.js 24 LTS. |
| The browser cannot connect to localhost | Make sure `npm run dev` is still running and open the exact URL shown in the terminal. |

## Development

Run these commands from the project directory:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server with live updates. |
| `npm test` | Run all Vitest tests once. |
| `npm run test:watch` | Re-run tests as files change. |
| `npm run lint` | Check code quality with Oxlint. |
| `npm run build` | Type-check the application and create the production build in `dist/`. |
| `npm run preview` | Preview the production build locally (run `npm run build` first). |

## Project documentation

- [Architecture](docs/architecture.md)
- [Design system](docs/design-system.md)
- [Adding topic pages](docs/adding-pages.md)
- [Roadmap](docs/roadmap.md)

## Status

AlgoAtlas is under active development. The website foundation and the first interactive lesson, linear search, are available in the repository. The catalogue distinguishes planned lessons from available content. Further algorithms, data structures, visualisations and interactive tools will be added incrementally.

Public web hosting is planned. Until then, use the local installation instructions above; a localhost address is only accessible on the device running the server.
