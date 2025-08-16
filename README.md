# Three.js Project

A simple Three.js application featuring 3D shapes with shadows, lighting controls, and textures.

## Features

- Interactive 3D scene with geometric shapes
- Real-time shadows and lighting
- GUI controls for lighting adjustment
- Textured materials and wireframe rendering

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm

### Installation

1. Clone or download this project
2. Navigate to the project directory
3. Install all dependencies (dev and runtime):

```bash
npm install
```

4. Install development dependencies for TypeScript:

```bash
npm install --save-dev typescript @types/three
```

### Running the Application

Start the development server:

```bash
npm run dev
```

The application will open in your browser at `http://localhost:5173` (or another available port).

### Dependencies

**Development Dependencies:**
- Vite - Build tool and development server
- TypeScript - Type checking and compilation
- @types/three - TypeScript definitions for Three.js

**Runtime Dependencies:**
- Three.js - 3D graphics library
- dat.gui - GUI controls for interactive parameters

## Usage

- Use mouse to orbit around the scene
- Adjust lighting settings using the GUI panel
- Observe real-time shadows cast by the directional light