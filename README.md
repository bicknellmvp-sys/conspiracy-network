The Conspiracy AI Network
A minimalist dark-terminal chat UI for roleplaying conspiracy personas, built with Next.js, React, and Tailwind CSS. Backend calls Gemini via the @google/genaiSDK through a Next.js API route.

Screenshot vibe
Ultra-dark terminal archive style — pitch black background, obsidian cards, terminal neon green accents, redacted government archive feel.

Getting started
1. Clone and install
Shell

Expand

Download

Copy
git clone https://github.com/YOUR_USERNAME/conspiracy-network.git
cd conspiracy-network
npm install
2. Set up the API key
Copy the example env file and fill in your key:

Shell

Expand

Download

Copy
cp .env.local.example .env.local
Edit .env.localand add your Gemini API key:

code

Expand

Download

Copy
GEMINI_API_KEY=your_key_here
Get a key from Google AI Studio if you don't have one.

3. Run the app
Shell

Expand

Download

Copy
npm run dev
Open http://localhost:3000.

Project structure
Path	Purpose
app/page.tsx	Main shell — header, chat window, sidebar, upgrade modal
app/api/chat/route.ts	POST endpoint that calls Gemini with a dynamic persona-based system instruction
components/Header.tsx	Logo + tier tabs; locked tabs trigger the upgrade modal
components/ChatWindow.tsx	Message feed, starter pills, input, persona toggle
components/Sidebar.tsx	Character list, daily-limit badge, unlock button
components/UpgradeModal.tsx	Tier selection overlay ( $4.99 / $ 9.99)
lib/rateLimit.ts	Client-side daily message counter (localStorage-based)
Environment variables
Variable	Required	Description
GEMINI_API_KEY	Yes	Google AI Studio API key for the chat route
See .env.local.examplefor the exact key name.

Model note
The route currently targets gemini-2.5-flash. Model identifiers can change over time — if the call fails, check the current model name in the @google/genaiSDK docs and update the modelfield in app/api/chat/route.ts.

Daily limits
The daily message counter is client-side and stored in localStorage. It resets each calendar day. For a real deployment, move the count and reset logic to a server-side store (DB or KV) keyed by user/session.

Upgrade flow
Clicking a locked tier tab or a locked operative in the sidebar opens the upgrade modal. Tier selection is currently a stub — swap the console.login app/page.tsxfor your billing/entitlement call when ready.

License
This project is provided as-is for personal and experimental use.