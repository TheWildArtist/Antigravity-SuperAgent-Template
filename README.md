# 🚀 Antigravity SuperAgent Blueprint

Welcome to your **SuperAgent Blueprint**! This repository is your "plug & play" DNA to clone and spin up an entirely new Antigravity Assistant on ANY computer or Docker container. 🧬✨

We've designed this to be **100% ADHD-friendly**, meaning instructions are atomic, clear, and hyper-focused. No overwhelming walls of text. Let's do this! 🎯

---

## 🛠️ Step 1: The Setup (Clone & Install)

1. **Clone this repository** to your new computer or container:
   ```bash
   git clone <YOUR-REPO-URL>
   cd Antigravity-SuperAgent-Template
   ```
2. **Install the engines**:
   ```bash
   npm install
   ```

---

## 🗝️ Step 2: The "Keys to the Kingdom" (.env)

Your SuperAgent needs its credentials to talk to the world. We've created a template for you.

1. **Rename the template**:
   Rename the `.env.example` file in this folder to `.env`
2. **Fill in the blanks**:
   Open `.env` and paste in your API keys. Here's where to find them:
   - 🧠 **OpenAI / Gemini / Kie**: Get these from their respective developer dashboards.
   - 📡 **Telegram**: Talk to `@BotFather` on Telegram to get a new Bot Token.
   -  supabase Postgres: From your Supabase Project Settings -> Database.

---

## 🔌 Step 3: Connect MCPs (The Plugins)

MCPs (Model Context Protocol) give your agent superpowers. 

1. **Locate your MCP Config**: 
   Depending on your agent platform, find where `mcp_config.json` is stored (usually in a `.gemini`, `claude`, or similar app data folder).
2. **Copy the Template**: 
   Open `mcp_config.json.template` from this repository.
3. **Fill & Paste**: 
   Replace the `YOUR_..._HERE` placeholders with your actual API keys (Notion, GitHub, Pinecone, Supabase, n8n), and copy the whole thing into your active `mcp_config.json`.

---

## ⚡ Step 4: Fire it Up!

Everything is wired up. Time to launch the Mission Control Dashboard!

1. **Run the Dashboard**:
   ```bash
   npm run dev
   ```
2. **Open your browser** and go to `http://localhost:5173`. 
3. **Check the Status Lights**: Ensure all your connections are showing **Green/Online**! 🟢

🎉 **BOOM! Your new Antigravity SuperAgent is ALIVE!** 🚀
