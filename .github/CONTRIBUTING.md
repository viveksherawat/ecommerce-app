# Contributing to E-Commerce App

Thank you for your interest in contributing to this project! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and constructive in all interactions
- Welcome diverse perspectives and ideas
- Focus on the code, not the person

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/ecommerce-app.git
   cd ecommerce-app
   ```
3. **Create a new branch** for your feature:
   ```bash
   git checkout -b feature/your-feature-name
   ```
4. **Install dependencies**:
   ```bash
   npm install
   ```
5. **Start the development server**:
   ```bash
   npm run dev
   ```

## Development Guidelines

### Code Style
- Use functional components only (no class components)
- Use React Hooks (useState, useEffect, useCallback, etc.)
- Follow consistent naming conventions:
  - Components: PascalCase (e.g., `ProductCard.jsx`)
  - Files: Match component names
  - Functions/variables: camelCase
  - CSS classes: kebab-case

### Commit Messages
- Use clear, descriptive commit messages
- Format: `type: short description`
- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`
- Examples:
  ```
  feat: add product rating feature
  fix: resolve cart quantity bug
  docs: update installation guide
  ```

### Component Structure
Each component should follow this structure:
```jsx
import './ComponentName.css';

function ComponentName({ prop1, prop2, onAction }) {
  // Hooks at the top
  const [state, setState] = useState(null);
  
  // Event handlers
  const handleAction = () => {
    // implementation
  };
  
  // Render
  return (
    <div className="component-name">
      {/* JSX */}
    </div>
  );
}

export default ComponentName;
```

### CSS Guidelines
- One CSS file per component
- Use class names matching component names
- Mobile-first responsive design
- No CSS frameworks (pure CSS)
- Use flexbox/grid for layouts

## Testing Your Changes

Before submitting a PR:

1. **Test the app locally**:
   ```bash
   npm run dev
   ```

2. **Check for errors**: Ensure no console errors or warnings
3. **Test all features**:
   - Product search and filtering
   - Cart add/remove/update
   - Responsive design on mobile/tablet/desktop
   - localStorage persistence

4. **Build for production**:
   ```bash
   npm run build
   ```

5. **Run linter**:
   ```bash
   npm run lint
   ```

## Types of Contributions

### Bug Fixes
- Create an issue describing the bug
- Include steps to reproduce
- Submit a PR with the fix
- Reference the issue in the PR

### New Features
- Open an issue first to discuss the feature
- Ensure it aligns with project goals
- Follow the code guidelines
- Add documentation if needed

### Documentation
- Fix typos or unclear sections
- Add examples or clarifications
- Update API documentation
- Create guides for complex features

### Performance Improvements
- Benchmark before and after
- Ensure no functionality is lost
- Document the improvements

## Pull Request Process

1. **Update your branch** with the latest main:
   ```bash
   git fetch origin
   git rebase origin/master
   ```

2. **Push your branch**:
   ```bash
   git push origin feature/your-feature-name
   ```

3. **Create a Pull Request** on GitHub with:
   - Clear title describing the change
   - Description of what changed and why
   - Reference to related issues (if any)
   - Screenshots for UI changes

4. **PR Template** (for reference):
   ```markdown
   ## Description
   Brief description of changes
   
   ## Type of Change
   - [ ] Bug fix
   - [ ] New feature
   - [ ] Documentation
   - [ ] Performance improvement
   
   ## Testing
   How to test these changes
   
   ## Screenshots (if applicable)
   Include screenshots for UI changes
   
   ## Related Issues
   Fixes #(issue number)
   ```

5. **Address Feedback**: Respond to review comments and make requested changes

6. **PR Merge**: Once approved, the PR will be merged

## Project Structure

```
ecommerce-app/
├── src/
│   ├── components/          # Reusable components
│   │   ├── ProductList.jsx
│   │   ├── ProductCard.jsx
│   │   ├── SearchAndFilter.jsx
│   │   ├── Cart.jsx
│   │   └── CartItem.jsx
│   ├── App.jsx              # Main app component
│   ├── index.css            # Global styles
│   └── main.jsx             # Entry point
├── .github/                 # GitHub specific files
├── public/                  # Static assets
├── README.md                # Project documentation
└── package.json             # Dependencies
```

## Questions?

- Open an issue for bugs or questions
- Check existing issues before opening a new one
- Use clear, descriptive titles
- Provide context and examples

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

Happy contributing! 🎉
