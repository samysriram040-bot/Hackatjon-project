# Contributing to Student Identity Blockchain

Thank you for your interest in contributing to this project! This document provides guidelines and instructions for contributing.

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in Issues
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Your environment (OS, browser, Node version)

### Suggesting Features

1. Open an issue with the "Feature Request" label
2. Describe the feature and its benefits
3. Provide examples or mockups if possible

### Code Contributions

#### Setup Development Environment

1. Fork the repository
2. Clone your fork:
```bash
git clone https://github.com/yourusername/student-identity-blockchain.git
cd student-identity-blockchain
```

3. Add upstream remote:
```bash
git remote add upstream https://github.com/original/student-identity-blockchain.git
```

4. Install dependencies:
```bash
npm install
```

5. Create a branch:
```bash
git checkout -b feature/your-feature-name
```

#### Development Workflow

1. Make your changes
2. Test thoroughly:
```bash
# Run tests
npm test

# Test locally
npm run node  # Terminal 1
npm run deploy  # Terminal 2
npm run dev  # Terminal 3
```

3. Follow code style:
   - Use TypeScript for type safety
   - Follow existing code patterns
   - Add comments for complex logic
   - Use meaningful variable names

4. Commit your changes:
```bash
git add .
git commit -m "feat: add new feature"
```

Use conventional commits:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes
- `refactor:` - Code refactoring
- `test:` - Test changes
- `chore:` - Build/config changes

5. Push to your fork:
```bash
git push origin feature/your-feature-name
```

6. Create a Pull Request:
   - Go to the original repository
   - Click "New Pull Request"
   - Select your branch
   - Fill in the PR template
   - Wait for review

#### Code Style Guidelines

**TypeScript/JavaScript:**
- Use TypeScript whenever possible
- Use functional components with hooks
- Use async/await instead of .then()
- Add proper error handling
- Use const over let when possible

**Solidity:**
- Follow Solidity style guide
- Add NatSpec comments
- Use events for important state changes
- Implement access control
- Write comprehensive tests

**React Components:**
- One component per file
- Use meaningful component names
- Props should be typed
- Extract reusable logic to hooks
- Keep components small and focused

**CSS/Styling:**
- Use TailwindCSS utility classes
- Keep styles close to components
- Use consistent spacing
- Make UI responsive

#### Testing Guidelines

**Smart Contracts:**
```javascript
describe("Feature Name", function () {
  it("should do something", async function () {
    // Arrange
    const setup = await setupTest();
    
    // Act
    const result = await contract.doSomething();
    
    // Assert
    expect(result).to.equal(expected);
  });
});
```

**Frontend:**
- Test user interactions
- Test edge cases
- Test error states
- Test loading states

#### Pull Request Guidelines

Your PR should:
- Have a clear title and description
- Reference related issues
- Include tests for new features
- Update documentation if needed
- Pass all CI checks
- Have no merge conflicts

**PR Template:**
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
How has this been tested?

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-reviewed code
- [ ] Commented complex code
- [ ] Updated documentation
- [ ] Added tests
- [ ] Tests pass locally
- [ ] No new warnings
```

### Review Process

1. Maintainers will review your PR
2. Address any requested changes
3. Once approved, your PR will be merged
4. Your contribution will be credited

## Development Tips

### Smart Contract Development

- Always test on local network first
- Use Hardhat console for debugging:
```bash
npx hardhat console --network localhost
```

- Check gas usage:
```bash
npm run test
# Look for gas reporter output
```

### Frontend Development

- Use React DevTools for debugging
- Check console for errors
- Test on different screen sizes
- Test wallet connection flows

### Common Issues

**Issue: Contract changes not reflecting**
- Solution: Redeploy contract and update address

**Issue: Transaction fails**
- Solution: Check gas limits and account balance

**Issue: Build errors**
- Solution: Clear cache and reinstall:
```bash
rm -rf node_modules .next
npm install
```

## Project Structure

```
student-identity-blockchain/
├── app/              # Next.js pages
├── components/       # React components
├── contracts/        # Solidity contracts
├── scripts/          # Deployment scripts
├── test/             # Tests
├── utils/            # Utilities
└── public/           # Static files
```

## Community Guidelines

- Be respectful and constructive
- Help others when you can
- Share knowledge and learn together
- Follow the Code of Conduct

## Code of Conduct

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone.

### Our Standards

**Positive behavior:**
- Using welcoming language
- Being respectful of differing viewpoints
- Accepting constructive criticism
- Focusing on what's best for the community

**Unacceptable behavior:**
- Trolling, insulting, or derogatory comments
- Personal or political attacks
- Public or private harassment
- Publishing others' private information

### Enforcement

Report violations to project maintainers. All complaints will be reviewed and investigated.

## Questions?

- Open an issue for questions
- Check existing documentation
- Join our community discussions

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to Student Identity Blockchain!
