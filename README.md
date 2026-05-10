# Logic Panda

A production-ready React + Vite application with enterprise-level scaling.

## Features

- **Scalable Architecture**: Modular folder structure.
- **Environment Management**: Support for Production, Beta, and Internal environments.
- **Firebase Auth**: Fully integrated authentication with service abstraction.
- **Modern UI**: Glassmorphic dark theme with reusable components.
- **Routing**: Secure protected and public route system.

## Getting Started

### Prerequisites

- Node.js (Latest LTS)
- npm or yarn

### Installation

```bash
npm install
```

### Environment Configuration

Create a `.env` file in the root directory and update it with your Firebase credentials:

```bash
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
# ... etc
```

### Running the App

```bash
npm run dev
```

## Directory Structure

- `src/components`: Reusable UI components.
- `src/screens`: Main application pages.
- `src/services`: Firebase and API abstractions.
- `src/context`: State management (Auth).
- `src/layouts`: Layout wrappers.
- `src/routes`: Routing configuration and guards.
