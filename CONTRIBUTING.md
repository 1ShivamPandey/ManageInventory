# Contributing to ManageInventory

Thank you for considering contributing to ManageInventory! This document provides guidelines and instructions for contributing.

## Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [Development Workflow](#development-workflow)
4. [Code Standards](#code-standards)
5. [Commit Guidelines](#commit-guidelines)
6. [Pull Request Process](#pull-request-process)
7. [Reporting Bugs](#reporting-bugs)
8. [Feature Requests](#feature-requests)

## Code of Conduct

- Be respectful and inclusive
- Focus on code and ideas, not individuals
- Be constructive in feedback
- Respect different opinions and experience levels

## Getting Started

### Fork and Clone

```bash
# Fork the repository on GitHub
# Clone your fork
git clone https://github.com/YOUR_USERNAME/ManageInventory.git
cd ManageInventory

# Add upstream remote
git remote add upstream https://github.com/ORIGINAL_OWNER/ManageInventory.git
```

### Set Up Development Environment

```bash
# Create a development branch
git checkout -b feature/your-feature-name

# Install dependencies
npm install

# Start development server
npm run dev
```

## Development Workflow

### 1. Create a Feature Branch

```bash
git checkout -b feature/add-audit-logs
# or
git checkout -b fix/login-validation-error
# or
git checkout -b docs/update-readme
```

**Branch naming conventions:**
- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation
- `style/` - Code style/formatting
- `refactor/` - Code refactoring
- `test/` - Adding tests

### 2. Make Your Changes

Follow the code standards (see below) when making changes.

### 3. Test Your Changes

```bash
# Run linting
npm run lint

# Run type checking
npm run type-check

# Manually test in browser
npm run dev
```

### 4. Commit Your Changes

Follow the commit guidelines (see below).

### 5. Push to Your Fork

```bash
git push origin feature/your-feature-name
```

### 6. Create a Pull Request

Go to GitHub and create a pull request with a clear description.

## Code Standards

### TypeScript

- Always use TypeScript for new code
- Enable strict mode
- Avoid `any` types - use proper types instead
- Write types first when possible

```typescript
// ✅ Good
interface User {
  id: string;
  name: string;
  email: string;
}

const getUser = (id: string): Promise<User> => {
  // ...
};

// ❌ Avoid
const getUser = (id: any): any => {
  // ...
};
```

### React Components

- Use functional components
- Use hooks for state and effects
- Keep components focused and single-purpose
- Extract reusable logic into custom hooks

```typescript
// ✅ Good
const UserProfile = ({ userId }: { userId: string }) => {
  const { data: user, isLoading } = useUser(userId);

  if (isLoading) return <Loader />;

  return <div>{user?.name}</div>;
};

// ✅ Extract custom hook
const useUser = (userId: string) => {
  return useQuery({
    queryKey: ['user', userId],
    queryFn: () => userAPI.getUser(userId),
  });
};
```

### Styling

- Use Tailwind CSS utility classes
- Keep component sizes reasonable
- Use custom components from `@components/ui`
- Avoid inline styles

```typescript
// ✅ Good
<div className="flex items-center justify-between p-4 bg-white rounded-lg">

// ❌ Avoid
<div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px' }}>
```

### File Organization

```
src/
├── components/
│   ├── common/      # Reusable components
│   ├── forms/       # Form components
│   ├── layout/      # Layout components
│   └── ui/          # UI primitives
├── pages/           # Page components
├── hooks/           # Custom React hooks
├── api/             # API functions
├── types/           # TypeScript types
├── constants/       # Constants
└── utils/           # Utility functions
```

### Naming Conventions

```typescript
// Components: PascalCase
const UserProfile = () => {};

// Hooks: useCamelCase
const useUserData = () => {};

// Constants: UPPER_SNAKE_CASE
const DEFAULT_PAGE_SIZE = 10;

// Types/Interfaces: PascalCase
interface User {}
type UserStatus = 'active' | 'inactive';

// Functions: camelCase
const formatCurrency = () => {};

// Variables: camelCase
const userName = 'John';
```

## Commit Guidelines

### Conventional Commits

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation
- `style` - Formatting, missing semicolons, etc
- `refactor` - Code change without feature/fix
- `perf` - Performance improvement
- `test` - Adding tests
- `chore` - Build process, dependencies

**Examples:**

```
feat(products): add product search functionality

- Implement debounced search input
- Add search query to API request
- Update ProductsPage with search state
```

```
fix(auth): resolve login token refresh issue

Fixes issue where expired tokens weren't being automatically refreshed.
Added retry logic to token refresh endpoint.

Fixes #123
```

```
docs: update installation instructions

- Add Node.js version requirement
- Add troubleshooting section
```

## Pull Request Process

### Before Submitting

1. Update your branch with latest upstream changes:
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. Run tests and linting:
   ```bash
   npm run lint
   npm run type-check
   ```

3. Test your changes thoroughly

### PR Template

```markdown
## Description
Briefly describe your changes.

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation
- [ ] Other

## Related Issues
Fixes #123

## Testing
Describe how you tested these changes.

## Screenshots
Add screenshots if applicable.

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex logic
- [ ] Documentation updated
- [ ] No new console warnings
```

### Review Process

- At least one approval required
- All tests must pass
- No conflicts with main branch
- Squash commits before merging (optional)

## Reporting Bugs

### Before Reporting

- Check existing issues
- Test with latest version
- Ensure you're using supported Node.js version

### Bug Report Template

```markdown
## Description
Clear description of the bug.

## Steps to Reproduce
1. Navigate to...
2. Click on...
3. Observe...

## Expected Behavior
What should happen.

## Actual Behavior
What actually happens.

## Environment
- OS: Windows 10
- Node.js: v18.0.0
- npm: 9.0.0
- Browser: Chrome 120

## Screenshots
If applicable.

## Additional Context
Any other context.
```

## Feature Requests

### Feature Request Template

```markdown
## Description
Clear description of the requested feature.

## Use Case
Why would this feature be useful?

## Proposed Solution
How would you implement this?

## Alternatives
Any alternative approaches?

## Additional Context
Any other context or mockups.
```

## Code Review Guidelines

When reviewing code:

- Check for correctness and efficiency
- Ensure code follows standards
- Verify type safety
- Look for potential bugs
- Consider performance implications
- Provide constructive feedback

## Questions?

- Check the [README.md](./README.md)
- Check the [SETUP.md](./SETUP.md)
- Open a discussion on GitHub
- Create an issue

---

Thank you for contributing to ManageInventory! 🚀
