# Phoenix Maternal Wiley Treatment Plan Builder

A React application for generating audit-proof treatment plans following the Wiley methodology for perinatal mental health.

## Overview

This application helps PMH-C (Perinatal Mental Health Certified) clinicians create standardized, measurable treatment plans that adhere to the Wiley SMART format. The system maps Perinatal Mood and Anxiety Disorders (PMADs) to pre-written, evidence-based Wiley definitions and goals, ensuring the "Golden Thread" of medical necessity is unbreakable.

## Features

- **Wiley Compliance**: 100% of generated plans follow the Problem → Goal → Objective → Intervention hierarchy
- **SMART Adherence**: All objectives include placeholders for Frequency, Intensity, and Duration
- **Quick Customization**: Clinicians spend <2 minutes customizing pre-filled Wiley templates
- **Perinatal Focus**: Curated library of problems specific to the perinatal period
- **Copy-to-Clipboard**: Generated plans are formatted for easy EHR integration

## Architecture

### Data Structure

The application follows a strict hierarchical structure:

```
Problem
├── Definitions (Signs & Symptoms)
├── Long-Term Goals
│   └── Short-Term Objectives
│       └── Interventions
```

### Key Components

- `WileyBuilder.tsx`: Main workflow component
- `ObjectiveInput.tsx`: Handles objectives with variable inputs
- `WileyContext.tsx`: State management using React Context and useReducer
- `generatePlanOutput.ts`: Utility for formatting treatment plans
- `perinatal-library.ts`: Static data containing the curated Perinatal Library

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd wiley-treatment-planner
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:3000`.

### Running Tests

To run the unit tests:
```bash
npm test
```

To run tests with coverage:
```bash
npm run test:coverage
```

## Usage

1. **Select Problem**: Choose from the curated Perinatal Library (e.g., "Anxiety - Perinatal", "Depression - Postpartum")
2. **Verify Definitions**: Select at least 2 behavioral definitions that justify the diagnosis
3. **Select Long-Term Goal**: Choose a target goal with a date (default: 90 days)
4. **Select Short-Term Objectives**: Choose 2-3 measurable objectives that ladder up to the goal
5. **Select Interventions**: Choose corresponding clinician actions
6. **Copy Plan**: Once all requirements are met, copy the formatted plan to clipboard

## Development

### Adding New Problems

To add new perinatal problems to the library:

1. Edit `src/data/perinatal-library.ts`
2. Follow the existing structure for Problems, Definitions, Goals, Objectives, and Interventions
3. Ensure all hierarchical relationships are maintained

### Customizing Objectives

Objectives can include variable placeholders using `{variable}` syntax. When `hasVariable` is true, the UI will render an input field for customization.

## Testing

The application includes unit tests for the core functionality in `src/utils/generatePlanOutput.test.ts`. Tests verify:
- Proper formatting of treatment plans
- Variable interpolation
- Date formatting
- Error handling

## Deployment

To build the application for production:
```bash
npm run build
```

The optimized build will be available in the `build` directory.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Add tests if applicable
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, please open an issue in the GitHub repository.