# GitHub Setup Instructions

Your local Git repository is ready! Follow these steps to push your code to GitHub.

## Step 1: Create a GitHub Account (if you don't have one)
Visit https://github.com/signup and create a free account.

## Step 2: Create a New Repository on GitHub

1. Go to https://github.com/new
2. Fill in the repository details:
   - **Repository name**: `ecommerce-app`
   - **Description**: `A mini e-commerce React app with product listing, search, filters, and shopping cart`
   - **Visibility**: Choose "Public" (for portfolio) or "Private"
   - **Do NOT** initialize with README (we already have one)
   - Click "Create repository"

## Step 3: Add Remote and Push Code

After creating the repository on GitHub, you'll see commands to push an existing repository. Run these in your terminal:

```bash
cd c:\project\ecommerce-app

# Add the remote repository (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/ecommerce-app.git

# Rename branch to main (optional, but GitHub uses 'main' by default)
git branch -M main

# Push code to GitHub
git push -u origin main
```

## Step 4: Verify on GitHub

1. Go to your repository: `https://github.com/YOUR_USERNAME/ecommerce-app`
2. You should see all your files and commits
3. The README.md will display as your repository homepage

## Step 5: Add GitHub Topics (Optional)

On your repository page:
1. Click "⚙️ Settings"
2. Scroll to "Topics"
3. Add relevant topics:
   - `react`
   - `ecommerce`
   - `javascript`
   - `vite`
   - `shopping-cart`

## Step 6: Add a Repository Description

1. Click "⚙️ Settings"
2. Edit the "Description" field
3. Add: `A fully functional e-commerce React app with product search, filters, and shopping cart`

## Step 7: Enable GitHub Features

In Settings, consider enabling:
- **Discussions** - For community discussions
- **Issues** - For bug reports and feature requests
- **Wiki** - For documentation
- **Sponsorships** - To support continued development

## Common Git Commands

### After making changes locally:

```bash
# Check what files changed
git status

# Stage all changes
git add .

# Commit your changes
git commit -m "feat: add new feature"

# Push to GitHub
git push origin main
```

### Clone the repository later:

```bash
git clone https://github.com/YOUR_USERNAME/ecommerce-app.git
cd ecommerce-app
npm install
npm run dev
```

## Troubleshooting

### If you get "fatal: not a git repository":
```bash
cd c:\project\ecommerce-app
git status  # Should show "On branch main"
```

### If remote already exists:
```bash
# View current remotes
git remote -v

# Remove existing remote
git remote remove origin

# Add new remote
git remote add origin https://github.com/YOUR_USERNAME/ecommerce-app.git
```

### Authentication Issues:
GitHub now uses token-based authentication. If prompted:
1. Go to https://github.com/settings/tokens
2. Create a "Personal access token"
3. Use the token as your password

## Next Steps

1. ✅ Push your code to GitHub
2. Add a badge to your README (optional)
3. Share your repository with others
4. Consider adding CI/CD workflows (.github/workflows)
5. Set up GitHub Pages for hosting (optional)

## Optional: Set Up GitHub Actions for CI/CD

Create a workflow file `.github/workflows/build.yml`:

```yaml
name: Build and Deploy

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      - name: Install dependencies
        run: npm install
      - name: Run linter
        run: npm run lint
      - name: Build
        run: npm run build
```

Good luck with your repository! 🚀
