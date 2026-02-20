# How to Automate Deployment (DirectAdmin + Git)

Since we cannot connect to the database remotely, the best way to deploy is using **Git**. This allows you to push code from your computer to GitHub, and then DirectAdmin will pull it automatically (or manually).

## Phase 1: Setup Local Git (Already Started)
1.  **Initialize Git** (I have done this for you).
2.  **Commit your code**:
    ```bash
    git add .
    git commit -m "Initial setup"
    ```

## Phase 2: Push to GitHub (One-Time Setup)
1.  Go to [GitHub.com](https://github.com) and create a **New Repository** (e.g., `ai-news-platform`).
2.  **Do not** initialize with README/gitignore (we already have them).
3.  Copy the repository URL (e.g., `https://github.com/yourusername/ai-news-platform.git`).
4.  Link your local folder to GitHub:
    ```bash
    git remote add origin https://github.com/yourusername/ai-news-platform.git
    git branch -M main
    git push -u origin main
    ```

## Phase 3: Connect DirectAdmin to GitHub
1.  Log in to **DirectAdmin**.
2.  Search for **"Git"** or **"Git Manager"**.
3.  Create a **New Repository**:
    *   **Clone URL**: Paste your GitHub URL.
    *   **Branch**: `main`
    *   **Destination Path**: `public_html/api` (or wherever you want the backend).
4.  Click **Clone**.

## Phase 4: Configure the Server
1.  **Enter the folder** via File Manager or SSH.
2.  **Create/Edit `.env` file** on the server (DirectAdmin File Manager).
    *   Paste the *Production* details (MySQL user/pass).
    *   **Do not** use `DB_DIALECT=sqlite` on the server.
3.  **Install Dependencies** (via SSH or "Node.js App" in DirectAdmin):
    ```bash
    npm install
    cd frontend && npm install && npm run build
    ```
4.  **Start the App** (via PM2 or Node.js Selector).

---

## How to Preview LOCALLY (Right Now)
Since remote DB is blocked, I have enabled a **Local Preview Mode** using a file-based database (SQLite).

1.  Open `.env` file.
2.  Add this line to the bottom:
    ```
    DB_DIALECT=sqlite
    ```
3.  Start the server:
    ```bash
    node server.js
    ```
4.  Start the frontend:
    ```bash
    cd frontend
    npm run dev
    ```
5.  Go to `http://localhost:3000`.

**Note:** The local preview data (SQLite) is separate from the live server data (MySQL).
