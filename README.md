# Muhammad Azan — Portfolio

A React + Vite + TypeScript portfolio website. The site is built and deployed automatically by GitHub Actions; you do not need to run it in VS Code or build it on your computer.

## Deploy directly from GitHub

1. Create or open your GitHub repository.
2. Open the `portfolio` folder from this ZIP on your computer.
3. Upload **the contents inside `portfolio`** to the root of your GitHub repository. Do not upload the outer `portfolio` folder itself.
   - At the repository root, you should see `index.html`, `package.json`, `package-lock.json`, `src/`, `public/`, and `.github/`.
4. Commit the upload to the `main` branch.
5. In GitHub, open **Settings → Pages**.
6. Under **Build and deployment → Source**, choose **GitHub Actions**.
7. Open the **Actions** tab. The workflow named “Build and deploy portfolio to GitHub Pages” will install dependencies, build the site, and deploy it.
8. When the workflow has a green check mark, open **Settings → Pages** to find your published website URL.

Every new commit pushed to `main` will trigger another deployment automatically.

## Important repository layout

The `.github/workflows/deploy.yml` file must be present at the repository root inside `.github/workflows/`. GitHub Actions will not detect it if the entire outer `portfolio` directory is nested inside the repository.

## Project files

- `src/` — website components, sections, and portfolio content.
- `public/profile-azan.webp` — profile photograph.
- `public/Muhammad_Azan_Resume.pdf` — downloadable CV.
- `public/` — static assets.
- `.github/workflows/deploy.yml` — automatic GitHub Pages build and deployment.

## Update portfolio content

Most profile information, projects, experience, skills, education, and certifications are maintained in `src/data.ts`. Changes committed to `main` automatically trigger a new deployment.

## Notes

- This repository uses GitHub Actions to build the Vite app into `dist/`.
- In GitHub Pages settings, select **GitHub Actions**, not “Deploy from a branch”.
- The Vite configuration uses a relative base path so the site can work on a GitHub Pages project URL as well as a user-site URL.
- The contact form opens the visitor's email application; it does not send messages through a server.
