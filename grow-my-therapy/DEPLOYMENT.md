# How to Deploy to Vercel

This project is built with Next.js, which is developed by Vercel. This makes deployment extremely straightforward.

## Prerequisites

1.  **GitHub Account**: Ensure this project is pushed to a GitHub repository.
2.  **Vercel Account**: Sign up at [vercel.com](https://vercel.com/signup).

## Step-by-Step Deployment Guide

### Option 1: Deploy via Vercel Dashboard (Recommended)

1.  **Push your code to GitHub**:
    ```bash
    git add .
    git commit -m "Ready for deployment"
    git push origin main
    ```

2.  **Log in to Vercel**: Go to [vercel.com](https://vercel.com) and log in.

3.  **Add New Project**:
    - Click **"Add New..."** > **"Project"**.
    - Select **"Continue with GitHub"**.
    - Find your `grow-my-therapy` repository and click **"Import"**.

4.  **Configure Project**:
    - **Framework Preset**: Vercel should automatically detect `Next.js`.
    - **Root Directory**: If your project is in a subdirectory, edit this. otherwise leave as `./`.
    - **Build Command**: `next build` (default).
    - **Output Directory**: `.next` (default).
    - **Environment Variables**: We are not using any `.env` variables for this static site, so you can skip this.

5.  **Deploy**:
    - Click **"Deploy"**.
    - Wait for the build to complete (usually 1-2 minutes).
    - Once finished, you will get a live URL (e.g., `grow-my-therapy.vercel.app`).

### Option 2: Deploy via CLI

1.  **Install Vercel CLI**:
    ```bash
    npm i -g vercel
    ```

2.  **Login**:
    ```bash
    vercel login
    ```

3.  **Deploy**:
    Run this command in your project root:
    ```bash
    vercel
    ```
    - Follow the prompts (Select scope, Link to existing project? No, Project name? [Enter], Directory? ./).

## Post-Deployment Checks

- **Custom Domain**: If you have a custom domain (e.g., `drmayareynolds.com`), go to **Settings > Domains** in your Vercel project to add it.
- **Analytics**: You can enable Vercel Analytics/Speed Insights for performance monitoring.

## Troubleshooting

- **Build Fails?**
    - Check the "Logs" tab in Vercel.
    - Common issue: TypeScript errors or Linting errors. Run `npm run build` locally to see if it passes before pushing.
- **Images Not Loading?**
    - Ensure all images are in the `public/` folder and referenced correctly (e.g., `/images/file.jpg`).
