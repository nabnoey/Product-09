# DEPLOYMENT.md

This document outlines the steps taken to prepare the project for production deployment.

## 1. Environment Configuration (`.env`)

- **File Location:** `backend/.env`
- **Action:** Configured environment variables for production.
- **Details:**
  - `NODE_ENV=production`: Ensures the application runs in production mode, enabling optimizations and security features in Express.
  - `PORT=3001`: Sets the server's listening port.
  - `GEMINI_API_KEY`: Retained the existing API key. **Note:** For actual deployment, this should be set as a secret environment variable in the hosting provider's dashboard, not committed to version control.

## 2. Frontend Build

- **Action:** Built the React frontend for production.
- **Command:** `npm run build` was executed in the `frontend` directory.
- **Output:** This generated an optimized `dist` folder (`frontend/dist`) containing the static HTML, CSS, and JavaScript files.

## 3. Backend Serving Frontend

- **File:** `backend/server.js`
- **Action:** The Express server was configured to serve the static files from the frontend build.
- **Logic:**
  ```javascript
  if (process.env.NODE_ENV === 'production') {
    // Serve static files from the React app's build directory
    app.use(express.static(path.join(__dirname, '..', 'frontend', 'dist')));

    // For any other request, serve the React app's index.html
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, '..', 'frontend', 'dist', 'index.html'));
    });
  }
  ```
- This setup allows the backend to act as a single server for both the API and the user interface in a production environment.

## 4. Production Server Execution

- **File:** `backend/package.json`
- **Action:** Added a `start` script to run the server in production.
- **Script:**
  ```json
  "scripts": {
    "start": "node server.js"
  }
  ```
- This is the standard command used by hosting providers like Render to start the application.

## 5. Deployment Method (Render.com)

- **Method Chosen:** Option A, deploying on Render.com.
- **Reason:** Render is well-suited for full-stack applications, as it can run the Node.js backend and serve the static frontend from a single service.
- **Configuration:** A `render.yaml` file was created to define the deployment configuration for Render.
  - **Service Type:** `web`
  - **Build Command:** `npm install && npm run build` (Installs backend dependencies, then builds the frontend).
  - **Start Command:** `npm start` (Runs the backend server).
  - **Root Directory:** `./backend` (Specifies that commands should be run from the backend folder).

## 6. Security Checks

- **Action:** Implemented basic security hardening for the Express server.
- **Implementation:**
  - **Helmet:** The `helmet` middleware was added in `backend/server.js`. It helps secure the app by setting various HTTP headers (e.g., against XSS, clickjacking).
  - **CORS:** The `cors` middleware is enabled. For production, it's recommended to restrict the origin to the actual frontend domain for better security.
  - **Secrets:** The `GEMINI_API_KEY` is loaded from `.env` and is not hardcoded. The `render.yaml` file includes a comment reminding the user to set this as a secret in the Render dashboard.

---

**Deployment Summary:**

The project is now fully configured for deployment on Render.com. To deploy, you would typically:
1. Create a new Git repository and push the project code.
2. Connect the repository to a new "Blueprint" service on Render.
3. Render will automatically detect `render.yaml` and deploy the application according to the defined steps.
4. Set the `GEMINI_API_KEY` in the "Environment" tab of the service on Render.

## 7. Deployment on Vercel (Frontend)

- Project structure: static SPA in rontend built by Vite; backend runs separately (e.g., Render).
- Config file: ercel.json builds rontend and serves dist with SPA rewrites.
- Prerequisites:
  - Deploy backend first (e.g., Render) and get its public URL.
  - Set Vercel Environment Variable: VITE_API_BASE = your backend URL.
- Steps:
  1. Import repository into Vercel.
  2. Vercel will use ercel.json (no need to change Root Directory).
  3. In Project Settings ? Environment Variables, add VITE_API_BASE.
  4. Deploy. Frontend will call ${VITE_API_BASE}/api/....
- Notes:
  - rontend/public/favicon.ico added to avoid browser 404s.
  - If you want backend on Vercel, move routes to Serverless Functions and use a DB; writing to filesystem (like ackend/data/images.json) does not persist on Vercel.
