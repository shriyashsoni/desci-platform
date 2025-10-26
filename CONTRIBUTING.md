# Contributing to DeSci Platform

Thank you for your interest in contributing to the DeSci Platform! This document provides guidelines for contributing to the project.

## 🚀 Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/yourusername/desci-platform.git`
3. Create a branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Test thoroughly
6. Commit: `git commit -m "Add: your feature description"`
7. Push: `git push origin feature/your-feature-name`
8. Open a Pull Request

## 📋 Development Guidelines

### Code Style

- **JavaScript/TypeScript**: Follow ESLint configuration
- **Solidity**: Follow Solidity style guide
- **React**: Use functional components with hooks
- **Naming**: Use descriptive names (camelCase for JS, PascalCase for components)

### Commit Messages

Use conventional commits:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting)
- `refactor:` Code refactoring
- `test:` Adding tests
- `chore:` Maintenance tasks

Example: `feat: add research paper filtering by category`

### Testing

- Write tests for new features
- Ensure all tests pass: `npm run test`
- Test on BNB testnet before mainnet
- Include both unit and integration tests

### Smart Contracts

- Follow OpenZeppelin patterns
- Add comprehensive NatSpec comments
- Include security considerations
- Test gas optimization
- Run security checks

### Frontend

- Use TypeScript for type safety
- Follow React best practices
- Ensure responsive design
- Test wallet connections
- Handle loading and error states

## 🐛 Bug Reports

When reporting bugs, include:
- Clear description
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)
- Environment details (browser, wallet, network)

## 💡 Feature Requests

For feature requests:
- Describe the feature clearly
- Explain the use case
- Consider implementation complexity
- Discuss potential alternatives

## 🔒 Security

- Report security issues privately to [security@example.com]
- Do not open public issues for vulnerabilities
- Allow time for fixes before disclosure

## 📝 Documentation

- Update README.md for major changes
- Add JSDoc comments for functions
- Update API documentation
- Include examples for new features

## ✅ Pull Request Checklist

Before submitting:
- [ ] Code follows style guidelines
- [ ] Tests added and passing
- [ ] Documentation updated
- [ ] Commits are clean and descriptive
- [ ] No merge conflicts
- [ ] Tested on testnet
- [ ] Gas optimization considered (for contracts)

## 🤝 Code Review

- Be respectful and constructive
- Respond to feedback promptly
- Make requested changes
- Keep discussions focused

## 📜 License

By contributing, you agree that your contributions will be licensed under the MIT License.

## 🙏 Thank You

Your contributions make this project better for everyone!
