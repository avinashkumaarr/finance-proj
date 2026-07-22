# SpendWise AI 💸

Master Your Money Effortlessly with **SpendWise AI**, the next-generation personal finance coach that uses AI to analyze your spending and help you reach your goals faster.

![SpendWise Hero](https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2000&auto=format&fit=crop)

## ✨ Features

- **📱 Automatic SMS Parsing**: (Android Only) Our native mobile app securely listens to bank SMS notifications and automatically logs your transactions in the background—no manual entry required!
- **🤖 AI Financial Coach**: Powered by the blazing fast **Llama 3 AI**, your personalized coach analyzes your monthly habits, categorizes your spending, and gives you actionable, tailored financial advice.
- **📊 Smart Budgets**: Set categorical budgets and visualize your progress with beautiful real-time charts.
- **🔒 Secure & Private**: Backed by **Supabase**, your financial data is fully encrypted and isolated with strict Row Level Security (RLS) policies.
- **🌐 Cross-Platform**: Use the beautiful React dashboard on your computer, or the native Android app on your phone.

## 🚀 Tech Stack

### Web Dashboard
- React 18 + Vite
- TailwindCSS (Styling)
- Zustand (State Management)
- Lucide React (Icons)
- Recharts (Data Visualization)

### Mobile Application
- React Native + Expo
- Native Android Modules (SMS Listener)
- React Navigation

### Backend & AI
- Supabase (PostgreSQL, Auth, Edge Functions)
- Groq Cloud API (Llama 3 70B Model)

## 🛠️ Local Development Setup

### 1. Clone the repository
```bash
git clone https://github.com/avinashkumaarr/finance-project.git
cd finance-project
```

### 2. Set up the Web App
```bash
npm install
```

Create a `.env.local` file in the root directory with the following keys:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_GROQ_API_KEY=your_groq_api_key
```

Start the web development server:
```bash
npm run dev
```

### 3. Set up the Mobile App
Open a new terminal and navigate to the mobile folder:
```bash
cd mobile
npm install
```

To run the app locally on an Android emulator or device:
*(Note: Android SMS capabilities require a physical Android device to test fully)*
```bash
npx expo run:android
```

## 📦 Download the Android App
You can download the compiled `.apk` for Android directly from the website's landing page by clicking the **Download APK** button!

---
*Built with ❤️ for better financial futures.*
