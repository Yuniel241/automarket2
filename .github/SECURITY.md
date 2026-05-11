# Security Policy

## Reporting Security Vulnerabilities

If you discover a security vulnerability in this project, please email us instead of using the issue tracker.

**Do not open public GitHub issues for security vulnerabilities.**

## Security Best Practices

### For Developers

1. **Never commit `.env` files** - Always use `.env.example` as a template
2. **Keep dependencies updated** - Run `npm update` regularly
3. **Use strong JWT secrets** - Minimum 32 random characters
4. **Validate all inputs** - Use express-validator for backend
5. **Hash passwords** - Use bcryptjs (already configured)
6. **Secure database credentials** - Use environment variables
7. **Enable CORS carefully** - Restrict to known domains in production

### For Deployment

1. Set `NODE_ENV=production`
2. Use a strong, unique JWT_SECRET
3. Keep all secrets in secure environment variables
4. Use HTTPS in production
5. Implement rate limiting
6. Keep dependencies updated
7. Use a reverse proxy (nginx/Apache)
8. Enable security headers

## Dependencies Security

This project uses:
- `bcryptjs` for password hashing
- `jsonwebtoken` for authentication
- `express-validator` for input validation

Keep these updated for security patches.
