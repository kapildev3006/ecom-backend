# NativeWind Setup Fix

## Steps to Fix NativeWind CSS Not Working:

### 1. Stop the current Expo server
Press `Ctrl+C` in the terminal running `npx expo start`

### 2. Clear Metro Bundler cache and restart
```bash
cd client
npx expo start -c
```

### 3. Verify NativeWind is working
- You should see a blue background with a white card
- The card should have rounded corners, padding, and shadow
- The button should be indigo colored
- Text should have proper sizing and colors

### 4. If styles still don't work:
- Try reloading the app (press `r` in Metro terminal)
- Clear the cache on your device/emulator
- On Android: Shake device → Dev Settings → Reload
- On iOS: Cmd+R (simulator) or Shake device → Reload

### 5. Once NativeWind is confirmed working:
- We'll restore the full app with onboarding, auth, and main screens
- The backup is in the git history

## Configuration Files (Already Set Up):
✅ tailwind.config.js - Content paths configured
✅ babel.config.js - NativeWind babel plugin added  
✅ NativeWind v2.0.11 installed
✅ TailwindCSS 3.3.2 installed
