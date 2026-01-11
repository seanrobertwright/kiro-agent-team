# Publishing to npm

## Prerequisites

1. **Create an npm account** (if you don't have one):
   - Go to https://www.npmjs.com/signup
   - Create a free account

2. **Login to npm from your terminal**:
   ```bash
   npm login
   ```
   - Enter your username, password, and email
   - If you have 2FA enabled, enter your OTP code

## Pre-Publishing Checklist

1. **Update package.json**:
   - ✅ Set the correct `author` field (your name/email)
   - ✅ Update `repository.url` with your actual GitHub repo URL
   - ✅ Verify `version` is correct (start with `1.0.0` for first release)
   - ✅ Verify `files` array includes all necessary files (bin, .kiro, README.md)

2. **Test locally** (recommended):
   ```bash
   # Link the package locally
   npm link
   
   # In another project directory, test the install
   npx kiro-agent-team install
   ```

3. **Verify files will be included**:
   ```bash
   # See what files will be published
   npm pack --dry-run
   ```
   This shows you exactly what will be included in the package.

## Publishing Steps

### 1. Check package name availability

```bash
npm view kiro-agent-team
```

If it says "404 Not Found", the name is available. If it shows package info, the name is taken and you'll need to:
- Choose a different name (update `name` in package.json)
- Or use a scoped package: `@your-username/kiro-agent-team`

### 2. Publish to npm

```bash
npm publish
```

For scoped packages (if using `@your-username/kiro-agent-team`):
```bash
npm publish --access public
```

### 3. Verify publication

```bash
npm view kiro-agent-team
```

Or check on npmjs.com: https://www.npmjs.com/package/kiro-agent-team

## Testing After Publishing

Once published, test it from a clean directory:

```bash
# Create a test directory
mkdir test-install
cd test-install

# Test the install command
npx kiro-agent-team install

# Verify .kiro directory was created
ls -la .kiro
```

## Updating the Package

When you make changes and want to publish a new version:

1. **Update version** (choose one):
   ```bash
   npm version patch   # 1.0.0 -> 1.0.1 (bug fixes)
   npm version minor   # 1.0.0 -> 1.1.0 (new features)
   npm version major   # 1.0.0 -> 2.0.0 (breaking changes)
   ```
   
   Or manually edit `package.json` and change the version.

2. **Publish the update**:
   ```bash
   npm publish
   ```

## Troubleshooting

### "403 Forbidden - Two-factor authentication required"
**This is the most common issue when publishing!**

npm requires 2FA (Two-Factor Authentication) or a granular access token to publish packages.

**Option 1: Enable 2FA (Recommended)**
1. Go to https://www.npmjs.com/settings/[your-username]/security
2. Enable "Two-factor authentication"
3. Use an authenticator app (Google Authenticator, Authy, etc.) or SMS
4. After enabling, log out and log back in: `npm logout` then `npm login`
5. When logging in, you'll be prompted for your 2FA code

**Option 2: Use a Granular Access Token**
1. Go to https://www.npmjs.com/settings/[your-username]/tokens
2. Click "Generate New Token"
3. Select "Granular Access Token"
4. Set permissions to "Publish" (and optionally "Read" for viewing packages)
5. Check "Bypass 2FA" if you don't want to use 2FA
6. Copy the token (you won't see it again!)
7. Use it to login: `npm login --auth-type=legacy`
   - Username: your npm username
   - Password: [paste your token here]
   - Email: your npm email

**After setting up 2FA or token, try publishing again:**
```bash
npm publish
```

### "Package name already exists"
- Choose a different name or use a scoped package name

### "You must verify your email"
- Check your email and click the verification link from npm

### "403 Forbidden" (other reasons)
- Make sure you're logged in: `npm whoami`
- If using a scoped package, add `--access public`
- Check if 2FA is required (see above)

### Files not included in package
- Check the `files` array in package.json
- Or create a `.npmignore` file (opposite of `.gitignore`)

## Important Notes

- The `files` array in package.json controls what gets published
- The `.kiro` directory will be included because it's listed in `files`
- The `bin/cli.js` file will be included because `bin` is listed
- README.md will be included and shown on npmjs.com
