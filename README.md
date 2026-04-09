# SpendWise Finance Project

SpendWise is a financial application built with React, Vite, and Tailwind CSS. It uses Supabase for the backend database and authentication, and integrates Groq for AI-powered insights.

## Prerequisites

- Node.js (v18 or higher recommended)
- Git

## Getting Started

Follow these steps to run the application locally:

### 1. Clone the repository

```bash
git clone https://github.com/avinashkumaarr/finance-proj.git
cd finance-proj
```

### 2. Install Dependencies

Install the required npm packages:

```bash
npm install
```

### 3. Environment Variables

Create a file named `.env` in the root directory of the project and add the following keys. Note: For security reasons, do NOT commit the `.env` file!

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_GROQ_API_KEY=your_groq_api_key
```

### 4. Run the Dev Server

Start the Vite development server:

```bash
npm run dev
```

This will launch the project at `http://localhost:5173`.

## Technologies Used

- **Frontend**: React, Vite, Tailwind CSS, Recharts
- **State Management**: Zustand
- **Backend**: Supabase
- **AI Integration**: Groq API
