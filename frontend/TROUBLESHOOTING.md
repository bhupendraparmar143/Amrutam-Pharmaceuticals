# Troubleshooting Guide

## App Not Starting

If the app is not starting, follow these steps:

### 1. Clear Cache and Reinstall

```bash
cd frontend

# Delete node_modules and lock file
rm -rf node_modules
rm package-lock.json

# On Windows PowerShell:
# Remove-Item -Recurse -Force node_modules
# Remove-Item package-lock.json

# Reinstall dependencies
npm install

# Clear Expo cache
npx expo start -c
```

### 2. Check Node Version

Make sure you have Node.js 18 or higher:
```bash
node --version
```

### 3. Verify Installation

Check if all packages are installed:
```bash
npm list expo expo-router expo-asset
```

### 4. Check for Errors

Look for any error messages in the terminal. Common issues:
- Missing packages (install with `npm install <package-name>`)
- Port already in use (change port or kill process)
- Metro bundler cache issues (use `-c` flag)

### 5. Start Fresh

If nothing works, try:
```bash
cd frontend
npx expo start --clear
```

## Common Errors

### "Cannot find module"
- Run `npm install` to install missing packages
- Check if package is in `package.json`

### "Port already in use"
- Kill the process using the port
- Or use: `npx expo start --port 8082`

### "Metro bundler error"
- Clear cache: `npx expo start -c`
- Delete `.expo` folder
- Restart terminal

