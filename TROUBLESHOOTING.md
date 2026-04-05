# Troubleshooting Guide - Zorvyn Finance Dashboard

Quick solutions to common issues.

---

## 🔧 Installation Issues

### `npm install` fails

**Error:** `ERESOLVE unable to resolve dependency tree`

```bash
# Solution: Force install with legacy peer deps
npm install --legacy-peer-deps
```

**Error:** `EACCES permission denied`

```bash
# Solution (Mac/Linux): Fix npm permissions
sudo chown -R $(whoami) ~/.npm
npm install
```

### Node version error

**Error:** `The engine "node" is incompatible`

```bash
# Check your version
node --version

# Required: v18 or higher
# Install via nvm (recommended):
nvm install 18
nvm use 18
```

---

## 🚀 Startup Issues

### `npm start` fails

**Error:** `Cannot find module '@angular/core'`

```bash
# Reinstall dependencies
rm -rf node_modules
npm install
npm start
```

**Windows users:**
```powershell
Remove-Item -Recurse -Force node_modules
npm install
npm start
```

### Port 4200 already in use

**Error:** `Port 4200 is already in use`

```bash
# Kill process on port 4200
# Mac/Linux:
lsof -ti:4200 | xargs kill -9

# Windows:
netstat -ano | findstr :4200
taskkill /PID <PID> /F

# Or run on different port:
npm start -- --port 4201
```

---

## 🔐 Login Issues

### Can't log in

**Problem:** Login button does nothing

1. **Check email format** — Must be exactly:
   - `admin@zorvyn.com` (Admin role)
   - `viewer@zorvyn.com` (Viewer role)

2. **Check browser console** — Open DevTools (F12) → Console tab

3. **Clear session** — If stuck in a bad state:
   ```javascript
   // Run in browser console
   localStorage.clear()
   sessionStorage.clear()
   location.reload()
   ```

### Redirected back to login

**Problem:** Keep getting sent to `/login` after logging in

**Cause:** loginGuard is checking for authenticated user

**Solution:**
```javascript
// Check if auth state is set (browser console)
// If AuthService state is null, the login may have failed
```

Try logging in again with correct email.

---

## 📊 Dashboard Issues

### Charts not rendering

**Problem:** Blank spaces where charts should be

**Solutions:**

1. **Wait for data** — Charts load after API call completes
   
2. **Check console for errors:**
   ```
   Error: Cannot read properties of undefined (reading 'pipe')
   ```
   → Service may not be injected properly

3. **Verify ng2-charts is installed:**
   ```bash
   npm list ng2-charts chart.js
   ```
   Should show both packages. If missing:
   ```bash
   npm install chart.js ng2-charts
   ```

4. **Rebuild the app:**
   ```bash
   npm run build
   npm start
   ```

### Summary cards show ₹0

**Problem:** All values showing zero

**Possible causes:**

1. **API not responding** — Check Network tab in DevTools
   - Look for request to `swaggerhub.com/naa-4ab/test/1.0.0/transactions`
   - If failed, the mock API may be down

2. **No transactions loaded** — Check console for:
   ```
   Swagger API failed, using empty array.
   ```

**Workaround:** Add a transaction manually (as Admin) to see values.

---

## 👤 Role-Based Access Issues

### Admin Panel not visible

**Problem:** Logged in as Admin but can't see Admin Panel

**Check:**

1. **Active Role vs User Role**
   - You might be viewing as "Viewer"
   - Check header: "Viewing as: **Viewer**" vs "**Admin**"
   - Click "Switch to Admin View" if available

2. **Verify login email:**
   - Only `admin@zorvyn.com` has Admin role
   - `viewer@zorvyn.com` is always read-only

### "Switch Role" button not showing

**Problem:** No role switch button in header

**Cause:** Only Admins see this button

**Check:** Are you logged in as `admin@zorvyn.com`?

---

## 📝 Transaction Form Issues

### Can't add transaction

**Problem:** Save button doesn't work

**Checklist:**

1. ✅ Are you logged in as Admin?
2. ✅ Are you viewing as Admin (not Viewer)?
3. ✅ Is Amount filled in (not zero)?
4. ✅ Is Category filled in?
5. ✅ Is Date selected?

**Validation rules:**
- `amount` — Required, must be greater than 0
- `category` — Required, cannot be empty
- `date` — Required

### Transaction added but not visible

**Problem:** Submitted form but don't see transaction

**Solutions:**

1. **Check redirect** — After adding, you should be redirected to Dashboard
2. **Look at top of list** — New transactions appear at the top
3. **Refresh Dashboard** — Navigate away and back to `/dashboard`

---

## 🌐 API Issues

### Network errors in console

**Error:** `Failed to fetch` or `ERR_CONNECTION_REFUSED`

The app uses a SwaggerHub mock API:
```
https://virtserver.swaggerhub.com/naa-4ab/test/1.0.0
```

**If API is down:**
- The app will show empty transaction list
- You can still add transactions locally
- Added transactions won't persist after refresh

### CORS errors

**Error:** `Access to XMLHttpRequest blocked by CORS policy`

This shouldn't happen with the SwaggerHub API, but if it does:

1. Check you're running via `npm start` (not opening HTML directly)
2. Try disabling browser extensions that might interfere

---

## 🎨 Styling Issues

### Tailwind styles not applied

**Problem:** Raw unstyled HTML, no CSS

**Solutions:**

1. **Check styles.css** — Should contain:
   ```css
   @import 'tailwindcss';
   ```

2. **Rebuild:**
   ```bash
   npm run build
   npm start
   ```

3. **Clear browser cache:**
   - Hard refresh: `Ctrl+Shift+R` (Windows) / `Cmd+Shift+R` (Mac)

### Layout broken on mobile

**Problem:** Elements overlapping or cut off

**Solutions:**

1. **Check viewport meta tag** in `index.html`:
   ```html
   <meta name="viewport" content="width=device-width, initial-scale=1">
   ```

2. **Test in DevTools** — Toggle device toolbar (Ctrl+Shift+M)

---

## 🔄 State Issues

### Data not updating

**Problem:** Added transaction but balance didn't change

**Cause:** Observables may not be subscribed properly

**Debug steps:**

1. Check console for RxJS errors
2. Verify `async` pipe is used in templates:
   ```html
   {{ totalBalance$ | async }}
   ```

### Role persisting incorrectly

**Problem:** Role doesn't match logged-in user

**Solution:**
```javascript
// Clear stored state (browser console)
localStorage.clear()
location.reload()
```

---

## 🛠️ Development Issues

### TypeScript errors

**Error:** `Property 'X' does not exist on type 'Y'`

```bash
# Check TypeScript version
npm list typescript

# Should be ~5.9.x
# If wrong version:
npm install typescript@~5.9.2
```

### Angular CLI not found

**Error:** `'ng' is not recognized`

```bash
# Install globally
npm install -g @angular/cli

# Or use npx
npx ng serve
```

---

## ✅ Verification Checklist

After troubleshooting, verify these work:

| Feature | Test |
|---------|------|
| Login | Can log in with admin@zorvyn.com |
| Dashboard | See 3 summary cards |
| Charts | Line chart and doughnut chart render |
| Transactions | Table shows transaction list |
| Admin Panel | Visible when logged in as Admin |
| Add Transaction | Form submits and updates dashboard |
| Role Switch | Toggle changes Admin Panel visibility |
| Logout | Returns to login page |

---

## 🆘 Still Stuck?

1. **Check all console errors** — DevTools (F12) → Console
2. **Check network requests** — DevTools → Network tab
3. **Try incognito mode** — Rules out extension conflicts
4. **Try different browser** — Chrome, Firefox, Edge
5. **Fresh install:**
   ```bash
   rm -rf node_modules package-lock.json .angular dist
   npm install
   npm start
   ```

---

## 📚 Related Documentation

- [QUICKSTART.md](./QUICKSTART.md) — Setup instructions
- [README_DASHBOARD.md](./README_DASHBOARD.md) — Feature documentation
- [README.md](./README.md) — Project overview
