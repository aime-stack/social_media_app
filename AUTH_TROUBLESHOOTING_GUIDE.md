# SocialWave Auth Troubleshooting Guide

## 🔍 Pre-Deployment Checklist

### Environment Variables
Verify all required environment variables are set in Vercel:

**Required Variables:**
- [ ] `VITE_APPWRITE_URL` - Your Appwrite endpoint (e.g., `https://cloud.appwrite.io/v1`)
- [ ] `VITE_APPWRITE_PROJECT_ID` - Your Appwrite project ID
- [ ] `VITE_APPWRITE_DATABASE_ID` - Your database ID
- [ ] `VITE_APPWRITE_STORAGE_ID` - Your storage bucket ID
- [ ] `VITE_APPWRITE_USER_COLLECTION_ID` - Users collection ID
- [ ] `VITE_APPWRITE_POST_COLLECTION_ID` - Posts collection ID
- [ ] `VITE_APPWRITE_SAVES_COLLECTION_ID` - Saves collection ID

**Optional (Phase 1):**
- [ ] `VITE_APPWRITE_COMMENT_COLLECTION_ID` - Comments collection ID
- [ ] `VITE_APPWRITE_ADS_COLLECTION_ID` - Ads collection ID

**How to Check:**
1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Verify all variables are set for Production, Preview, and Development
3. Ensure variable names match exactly (case-sensitive)
4. Redeploy after adding/modifying variables

### Appwrite CORS Configuration
- [ ] **Add Vercel Domains to CORS**
  1. Go to Appwrite Dashboard → Settings → Domains
  2. Add your production domain: `https://your-project.vercel.app`
  3. Add preview pattern: `https://*.vercel.app`
  4. If using custom domain, add: `https://yourdomain.com`
  5. Save changes

- [ ] **Verify CORS Settings**
  - Only HTTPS domains should be allowed
  - No trailing slashes in domain URLs
  - Wildcard pattern `*.vercel.app` covers all preview deployments

### Appwrite Collection Permissions
- [ ] **Users Collection**
  - Create: `users` role
  - Read: `any` role
  - Update: `users` role (own documents)
  - Delete: `users` role (own documents)

- [ ] **Posts Collection**
  - Create: `users` role
  - Read: `any` role
  - Update: `users` role (own documents)
  - Delete: `users` role (own documents)

## 🧪 Testing Checklist

### Sign Up Flow
1. [ ] **Navigate to Sign Up Page**
   - URL: `/sign-up`
   - Form displays correctly
   - All fields are visible

2. [ ] **Fill Out Form**
   - Enter valid email
   - Enter password (min 8 characters)
   - Enter name
   - Enter username (optional)

3. [ ] **Submit Form**
   - Button shows loading state
   - Success: Redirects to home page
   - Error: Shows user-friendly error message

4. [ ] **Verify Account Creation**
   - Check Appwrite Dashboard → Auth → Users
   - User appears in list
   - Check Database → Users collection
   - User document exists

### Sign In Flow
1. [ ] **Navigate to Sign In Page**
   - URL: `/sign-in`
   - Form displays correctly

2. [ ] **Enter Credentials**
   - Use email from sign up
   - Enter correct password

3. [ ] **Submit Form**
   - Button shows loading state
   - Success: Redirects to home page
   - Error: Shows user-friendly error message

4. [ ] **Verify Session**
   - Check browser DevTools → Application → Cookies
   - Session cookie exists
   - Check localStorage for `cookieFallback`

### Error Scenarios
- [ ] **Invalid Email Format**
  - Error: "Please enter a valid email address."
  - Form doesn't submit

- [ ] **Weak Password**
  - Error: "Password must be at least 8 characters long."
  - Form doesn't submit

- [ ] **Duplicate Email**
  - Error: "An account with this email already exists. Please sign in instead."
  - User can navigate to sign in

- [ ] **Wrong Password**
  - Error: "Invalid email or password. Please check your credentials and try again."
  - Form allows retry

- [ ] **Non-existent Account**
  - Error: "No account found with this email. Please sign up first."
  - User can navigate to sign up

- [ ] **Network Error**
  - Error: "Network error. Please check your connection and try again."
  - User can retry

## 🐛 Common Issues & Solutions

### Issue 1: "Failed to create account"
**Symptoms:**
- Sign up fails immediately
- Error message appears

**Possible Causes:**
1. Invalid Appwrite configuration
2. Network/CORS issue
3. Invalid email format
4. Weak password

**Solutions:**
1. Check browser console for detailed error
2. Verify `VITE_APPWRITE_URL` and `VITE_APPWRITE_PROJECT_ID` in Vercel
3. Check Appwrite Dashboard → Settings → Domains (CORS)
4. Verify email format (must be valid email)
5. Check password requirements (min 8 characters)

**Debug Steps:**
```javascript
// Check in browser console
console.log(import.meta.env.VITE_APPWRITE_URL);
console.log(import.meta.env.VITE_APPWRITE_PROJECT_ID);
```

### Issue 2: "Account created but session failed"
**Symptoms:**
- Account appears in Appwrite
- User document not created
- Redirects to sign in page

**Possible Causes:**
1. Session creation failed
2. Permission issue creating user document
3. Database/collection ID incorrect

**Solutions:**
1. Check Appwrite Dashboard → Auth → Users (account exists)
2. Check Database → Users collection (document may be missing)
3. Verify `VITE_APPWRITE_DATABASE_ID` and `VITE_APPWRITE_USER_COLLECTION_ID`
4. Check Users collection permissions (Create: users role)
5. Try signing in manually (account may exist but document missing)

**Debug Steps:**
```javascript
// Check session in browser console
localStorage.getItem('cookieFallback');
```

### Issue 3: "Invalid email or password"
**Symptoms:**
- Sign in fails
- Error message appears

**Possible Causes:**
1. Wrong email or password
2. Account doesn't exist
3. Session creation failed
4. CORS issue

**Solutions:**
1. Verify email and password are correct
2. Check Appwrite Dashboard → Auth → Users (account exists)
3. Try resetting password in Appwrite Dashboard
4. Check browser console for CORS errors
5. Verify Appwrite CORS settings include Vercel domain

**Debug Steps:**
```javascript
// Check for CORS errors in Network tab
// Look for failed requests to Appwrite API
```

### Issue 4: "Network error"
**Symptoms:**
- Request fails
- Network error message

**Possible Causes:**
1. Appwrite URL incorrect
2. CORS not configured
3. Network connectivity issue
4. Appwrite service down

**Solutions:**
1. Verify `VITE_APPWRITE_URL` is correct
2. Check Appwrite Dashboard → Settings → Domains
3. Test Appwrite API directly (curl or Postman)
4. Check Appwrite status page
5. Verify internet connection

**Debug Steps:**
```bash
# Test Appwrite API
curl -X GET "https://cloud.appwrite.io/v1/health" \
  -H "X-Appwrite-Project: YOUR_PROJECT_ID"
```

### Issue 5: User redirected to sign in after sign up
**Symptoms:**
- Sign up appears successful
- Immediately redirected to sign in
- User not logged in

**Possible Causes:**
1. Session not created
2. Cookie not set
3. Auth context not updating
4. Redirect logic issue

**Solutions:**
1. Check browser DevTools → Application → Cookies
2. Check localStorage for `cookieFallback`
3. Verify `checkAuthUser()` is called after sign up
4. Check AuthContext for errors
5. Verify session creation in Appwrite Dashboard

**Debug Steps:**
```javascript
// Check in browser console
console.log(localStorage.getItem('cookieFallback'));
// Should show session data, not "[]"
```

### Issue 6: CORS Error
**Symptoms:**
- Browser console shows CORS error
- Requests fail with CORS message

**Possible Causes:**
1. Vercel domain not in Appwrite CORS
2. HTTP instead of HTTPS
3. Trailing slash in domain

**Solutions:**
1. Go to Appwrite Dashboard → Settings → Domains
2. Add exact Vercel domain: `https://your-project.vercel.app`
3. Add preview pattern: `https://*.vercel.app`
4. Ensure all domains use HTTPS
5. Remove trailing slashes
6. Save and wait 1-2 minutes for changes to propagate

**Debug Steps:**
```javascript
// Check CORS error in Network tab
// Look for "Access-Control-Allow-Origin" header
```

## 🔧 Production Testing Steps

### Step 1: Environment Setup
1. [ ] Deploy to Vercel
2. [ ] Add all environment variables
3. [ ] Configure Appwrite CORS
4. [ ] Redeploy after configuration

### Step 2: Sign Up Test
1. [ ] Open deployed URL
2. [ ] Navigate to `/sign-up`
3. [ ] Create new account
4. [ ] Verify redirect to home
5. [ ] Check user appears in Appwrite

### Step 3: Sign In Test
1. [ ] Sign out (if logged in)
2. [ ] Navigate to `/sign-in`
3. [ ] Sign in with created account
4. [ ] Verify redirect to home
5. [ ] Check session persists on refresh

### Step 4: Error Handling Test
1. [ ] Test invalid email format
2. [ ] Test weak password
3. [ ] Test duplicate email
4. [ ] Test wrong password
5. [ ] Verify all errors show user-friendly messages

### Step 5: Session Persistence Test
1. [ ] Sign in
2. [ ] Refresh page
3. [ ] Verify still logged in
4. [ ] Close browser and reopen
5. [ ] Verify session persists

## 📊 Monitoring & Logs

### Browser Console
- Check for JavaScript errors
- Look for failed API requests
- Verify environment variables are loaded

### Vercel Logs
1. Go to Vercel Dashboard → Your Project → Deployments
2. Click on latest deployment
3. Check "Functions" tab for serverless function logs
4. Check "Build Logs" for build-time errors

### Appwrite Logs
1. Go to Appwrite Dashboard → Logs
2. Filter by "Auth" or "Database"
3. Look for error messages
4. Check request/response details

## 🚨 Emergency Fixes

### If Sign Up/Sign In Completely Broken:
1. **Check Environment Variables**
   - Verify all `VITE_APPWRITE_*` variables are set
   - Ensure no typos in variable names
   - Redeploy after changes

2. **Check CORS**
   - Add Vercel domain to Appwrite CORS
   - Wait 2 minutes for propagation
   - Clear browser cache

3. **Check Appwrite Status**
   - Visit Appwrite status page
   - Verify service is operational

4. **Rollback Deployment**
   - If recent deployment broke auth
   - Rollback to previous working version
   - Investigate changes

### If Users Can't Sign In:
1. **Verify Account Exists**
   - Check Appwrite Dashboard → Auth → Users
   - Verify email is correct

2. **Reset Password**
   - Use Appwrite Dashboard to reset password
   - Or implement password reset flow

3. **Check Permissions**
   - Verify Users collection permissions
   - Ensure `users` role can read own documents

## 📝 Error Message Reference

| Error Message | Cause | Solution |
|--------------|-------|----------|
| "Please enter a valid email address." | Invalid email format | Check email format |
| "Password must be at least 8 characters long." | Weak password | Use 8+ character password |
| "An account with this email already exists." | Duplicate email | Sign in instead |
| "Invalid email or password." | Wrong credentials | Check email/password |
| "No account found with this email." | Account doesn't exist | Sign up first |
| "Network error. Please check your connection." | Network/CORS issue | Check CORS, network |
| "Account created but login failed." | Session creation failed | Try signing in manually |
| "Failed to save user profile." | Permission issue | Check collection permissions |

## ✅ Final Verification

Before marking auth as production-ready:

- [ ] Sign up works on deployed URL
- [ ] Sign in works on deployed URL
- [ ] Error messages are user-friendly
- [ ] Session persists on refresh
- [ ] CORS is configured correctly
- [ ] All environment variables are set
- [ ] No console errors
- [ ] Works on mobile browsers
- [ ] Works on desktop browsers
- [ ] Works on preview deployments

---

## 📞 Support

If issues persist:
1. Check Appwrite Documentation: https://appwrite.io/docs
2. Check Vercel Documentation: https://vercel.com/docs
3. Review error logs in browser console and Vercel dashboard
4. Test with a fresh account to rule out account-specific issues

