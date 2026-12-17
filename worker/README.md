# Die besten Autos Car-Request Worker — Setup Guide (5 Minutes, Free Tier)

This Cloudflare Worker receives car requests from `https://diebestenautos.de`, enforces **DSGVO-safe hashed-IP rate limiting** (max 3 requests/hour + 60s cooldown, zero raw IP storage, zero cookies), and opens a structured GitHub Issue in a **private** repository.

## 1. Create a Private GitHub Repo & Scoped Token
1. Create a new **Private** GitHub repository (e.g. `CarDuel-requests`) and add a label named `car-request`.
2. Go to **GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
   - **Repository access:** *Only select repositories* → pick `CarDuel-requests` only.
   - **Repository permissions:** **Issues → Read and write** (leave everything else as *No access*).
3. Copy the generated token.

## 2. Deploy the Cloudflare Worker
1. Log into [Cloudflare Dashboard](https://dash.cloudflare.com/) (Free plan) → **Workers & Pages → Create → Create Worker**.
2. Name it e.g. `diebestenautos-car-request`, paste the contents of `worker/car-request-worker.js`, and click **Deploy**.
3. Go to **Storage & Databases → KV → Create a namespace** named `RATE_LIMIT_KV`.
4. In your Worker → **Settings → Bindings → Add → KV Namespace**:
   - Variable name: `RATE_LIMIT_KV`
   - KV namespace: `RATE_LIMIT_KV`
5. In your Worker → **Settings → Variables and Secrets**:
   - **Plain text variables:**
     - `GITHUB_OWNER` = your GitHub username
     - `GITHUB_REPO` = `CarDuel-requests`
   - **Secrets (Encrypted):**
     - `GITHUB_TOKEN` = your fine-grained PAT from Step 1
     - `RATE_LIMIT_SALT` = any random 32+ character string

## 3. Connect the Frontend
1. Copy your Worker URL (e.g. `https://diebestenautos-car-request.<your-subdomain>.workers.dev`).
2. Open `js/hud-popovers.js`, find `CAR_REQUEST_ENDPOINT`, and paste the URL:
   ```js
   const CAR_REQUEST_ENDPOINT = 'https://diebestenautos-car-request.<your-subdomain>.workers.dev/';
   ```
3. Commit and push to GitHub Pages!
