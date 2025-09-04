# Animal Passport

## Project Description

Animal Passport is a web application that allows users to create digital passports for their pets and animals. The application helps pet owners keep track of important information such as:

- Vaccination records
- Medical history
- Identification details
- Travel documents
- Ownership information

## Technologies Used

This project is built with:

- React with TypeScript
- Vite for fast development and building
- Tailwind CSS for styling
- shadcn-ui component library

## Getting Started

### Prerequisites

- Node.js & npm installed
- Alternatively, Bun can be used for faster package management

### Installation

```sh
# Clone the repository
git clone <repository-url>

# Navigate to the project directory
cd animal-passpord-main

# Install dependencies with npm
npm install

# Or install with Bun (faster)
bun install
```

### Development

```sh
# Start the development server with npm
npm run dev

# Or with Bun
bun dev
```

The application will be available at http://localhost:5173

## Features

- Create and manage digital passports for multiple animals
- Store and track vaccination records
- Set reminders for upcoming veterinary appointments
- Generate PDF documents for travel and identification
- Secure storage of animal medical records

## Deployment

### Deploy to GitHub Pages

This project includes a GitHub Actions workflow for automatic deployment to GitHub Pages:

1. **Fork or create a repository** on GitHub
2. **Push your code** to the main branch
3. **Enable GitHub Pages** in your repository settings:
   - Go to Settings → Pages
   - Select "GitHub Actions" as source
   - The workflow will automatically deploy on every push to main

4. **Configure repository secrets** (if needed):
   - Go to Settings → Secrets and variables → Actions
   - Add any environment variables required for your build

### Manual Deployment

You can also build and deploy manually:

```sh
# Build the project
npm run build
# or
bun run build

# The built files will be in the 'dist' directory
# You can deploy these files to any static hosting service
```

### Environment Variables

Create a `.env` file for local development:

```env
VITE_APP_TITLE=Animal Passport
VITE_APP_DESCRIPTION=Digital passport for your pets
```

## License

This project is licensed under the MIT License - see the LICENSE file for details.
