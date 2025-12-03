# Complete Google OAuth Setup Guide for Gmail Inbox Manager

## 📋 Overview

To enable Google OAuth login in your application, you need to:
1. Create a Google Cloud Project
2. Enable required APIs
3. Create OAuth 2.0 credentials
4. Configure your backend with the credentials
5. Test the integration

---

## Step 1: Create Google Cloud Project

### 1.1 Go to Google Cloud Console
1. Open your browser and go to: **https://console.cloud.google.com/**
2. Sign in with your Google account

### 1.2 Create a New Project
1. Click on the **project dropdown** at the top (next to "Google Cloud")
2. Click **"NEW PROJECT"** button in the top right
3. Fill in the project details:
   - **Project name**: `Gmail Inbox Manager` (or any name you prefer)
   - **Organization**: Leave as "No organization" (unless you have one)
   - **Location**: Leave default
4. Click **"CREATE"**
5. Wait a few seconds for the project to be created
6. Make sure your new project is selected (check the dropdown at the top)

---

## Step 2: Enable Required Google APIs

### 2.1 Enable Google+ API (for OAuth)
1. In the left sidebar, click **"APIs & Services"** → **"Library"**
2. In the search bar, type: **"Google+ API"**
3. Click on **"Google+ API"** from the results
4. Click the blue **"ENABLE"** button
5. Wait for it to enable (you'll see a success message)

### 2.2 Enable Gmail API (for reading emails)
1. Still in the API Library, search for: **"Gmail API"**
2. Click on **"Gmail API"**
3. Click **"ENABLE"**
4. Wait for it to enable

**Why these APIs?**
- **Google+ API**: Allows OAuth login and gets user profile information
- **Gmail API**: Allows your app to read emails (needed for the n8n integration later)

---

## Step 3: Configure OAuth Consent Screen

Before creating credentials, you need to set up the OAuth consent screen (what users see when they log in).

### 3.1 Go to OAuth Consent Screen
1. In the left sidebar, click **"APIs & Services"** → **"OAuth consent screen"**

### 3.2 Choose User Type
1. Select **"External"** (allows anyone with a Google account to use your app)
2. Click **"CREATE"**

### 3.3 Fill in App Information (Page 1)
Fill in these required fields:

**App information:**
- **App name**: `Gmail Inbox Manager`
- **User support email**: Select your email from the dropdown
- **App logo**: (Optional) You can skip this for now

**App domain:** (Optional for testing, can skip)
- Application home page: `http://localhost:4200`
- Application privacy policy link: (leave empty for now)
- Application terms of service link: (leave empty for now)

**Authorized domains:** (Skip for now - only needed for production)

**Developer contact information:**
- **Email addresses**: Enter your email address

Click **"SAVE AND CONTINUE"**

### 3.4 Scopes (Page 2)
1. Click **"ADD OR REMOVE SCOPES"**
2. In the filter, search and select these scopes:
   - **`.../auth/userinfo.email`** - See your primary Google Account email address
   - **`.../auth/userinfo.profile`** - See your personal info
   - **`.../auth/gmail.readonly`** - View your email messages and settings
3. Click **"UPDATE"** at the bottom
4. Click **"SAVE AND CONTINUE"**

### 3.5 Test Users (Page 3)
For now, your app is in testing mode. You need to add test users who can log in:

1. Click **"+ ADD USERS"**
2. Enter your Gmail address (and any other emails you want to test with)
3. Click **"ADD"**
4. Click **"SAVE AND CONTINUE"**

### 3.6 Summary (Page 4)
1. Review the information
2. Click **"BACK TO DASHBOARD"**

**Important:** Your app is now in "Testing" mode. Only test users you added can log in. When you're ready to publish, you'll submit for verification.

---

## Step 4: Create OAuth 2.0 Credentials

Now create the actual OAuth credentials (Client ID and Secret).

### 4.1 Go to Credentials Page
1. In the left sidebar, click **"APIs & Services"** → **"Credentials"**

### 4.2 Create OAuth Client ID
1. Click **"+ CREATE CREDENTIALS"** at the top
2. Select **"OAuth client ID"**

### 4.3 Configure OAuth Client
1. **Application type**: Select **"Web application"**
2. **Name**: `Gmail Inbox Manager Web Client` (or any name)

3. **Authorized JavaScript origins**: Click **"+ ADD URI"**
   - Add: `http://localhost:8080`
   - Add: `http://localhost:4200`

4. **Authorized redirect URIs**: Click **"+ ADD URI"**
   - Add: `http://localhost:8080/login/oauth2/code/google`

   **⚠️ IMPORTANT**: The redirect URI must be **EXACTLY** this. Spring Security expects this format.

5. Click **"CREATE"**

### 4.4 Save Your Credentials
A popup will appear with your credentials:

```
Your Client ID
1234567890-abcdefghijklmnopqrstuvwxyz123456.apps.googleusercontent.com

Your Client Secret
GOCSPX-AbCdEfGhIjKlMnOpQrStUvWxYz
```

**⚠️ CRITICAL**: 
- Copy both the **Client ID** and **Client Secret** immediately
- Save them in a secure place (you'll need them in the next step)
- Click **"DOWNLOAD JSON"** to save a backup copy

---

## Step 5: Configure Your Backend Application

Now add the credentials to your Spring Boot backend.

### 5.1 Update .env File
1. Open the file: `Backend/.env` (create it if it doesn't exist)
2. Add these lines:

```env
# Database Configuration
DB_USERNAME=root
DB_PASSWORD=root

# JWT Secret (generate a secure one for production)
JWT_SECRET=404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970

# Google OAuth Credentials
GOOGLE_CLIENT_ID=YOUR_CLIENT_ID_HERE.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=YOUR_CLIENT_SECRET_HERE

# n8n Configuration
N8N_WEBHOOK_SECRET=change-this-in-production
N8N_WEBHOOK_ENABLED=true
N8N_BASE_URL=http://localhost:5678

# Frontend URL
FRONTEND_URL=http://localhost:4200

# Server Port
SERVER_PORT=8080
```

**Replace:**
- `YOUR_CLIENT_ID_HERE` with your actual Client ID
- `YOUR_CLIENT_SECRET_HERE` with your actual Client Secret

### 5.2 Verify application.yml
Your `application.yml` is already correctly configured! It references the environment variables:

```yaml
security:
  oauth2:
    client:
      registration:
        google:
          client-id: ${GOOGLE_CLIENT_ID}
          client-secret: ${GOOGLE_CLIENT_SECRET}
          scope:
            - email
            - profile
            - https://www.googleapis.com/auth/gmail.readonly
          redirect-uri: "{baseUrl}/login/oauth2/code/google"
```

### 5.3 Restart Your Backend
1. Stop your Spring Boot application (Ctrl+C in terminal)
2. Restart it:
   ```bash
   cd Backend
   mvn spring-boot:run
   ```
3. Wait for it to start completely (look for "Started BackendApplication")

---

## Step 6: Test Google OAuth Login

### Method 1: Direct Browser Test

1. **Open your browser** (Chrome, Firefox, etc.)
2. **Navigate to**: `http://localhost:8080/oauth2/authorization/google`
3. **You should see**: Google's login/consent screen
4. **Sign in** with one of the test users you added earlier
5. **Grant permissions** when asked (email, profile, gmail access)
6. **Result**: You'll be redirected to your Angular frontend with tokens in the URL:
   ```
   http://localhost:4200/oauth2/redirect?token=eyJhbGci...&refreshToken=eyJhbGci...
   ```

**If this works**, OAuth is configured correctly! ✅

### Method 2: Test Login Flow (Once Frontend is Built)

1. Open your Angular app: `http://localhost:4200/login`
2. Click **"Sign in with Google"** button
3. Complete the Google login flow
4. You should be redirected back and logged in

### Method 3: Test with Postman (API Testing)

You can't test OAuth directly in Postman, but you can test regular login:

1. **Register a user**:
   ```http
   POST http://localhost:8080/api/auth/register
   Content-Type: application/json

   {
     "email": "test@example.com",
     "password": "Test1234!",
     "firstName": "Test",
     "lastName": "User",
     "timezone": "UTC"
   }
   ```

2. **Login**:
   ```http
   POST http://localhost:8080/api/auth/login
   Content-Type: application/json

   {
     "email": "test@example.com",
     "password": "Test1234!"
   }
   ```

3. **Copy the token** from the response

4. **Test protected endpoint**:
   ```http
   GET http://localhost:8080/api/emails/dashboard
   Authorization: Bearer YOUR_TOKEN_HERE
   ```

---

## 🔧 Troubleshooting Common Issues

### Issue 1: "Error 400: redirect_uri_mismatch"

**Problem**: The redirect URI doesn't match what you configured in Google Cloud Console.

**Solution**:
1. Go back to Google Cloud Console → Credentials
2. Click on your OAuth 2.0 Client ID
3. Make sure the redirect URI is EXACTLY: `http://localhost:8080/login/oauth2/code/google`
4. Save and try again

### Issue 2: "Access blocked: Gmail Inbox Manager has not completed the Google verification process"

**Problem**: Your app is not verified (normal for development).

**Solution**:
1. Click "Advanced" on the warning page
2. Click "Go to Gmail Inbox Manager (unsafe)"
3. This is safe for your own app during development

OR add your email as a test user (Step 3.5 above)

### Issue 3: "The OAuth client was not found"

**Problem**: Client ID or Secret is incorrect in your `.env` file.

**Solution**:
1. Double-check your Client ID and Secret
2. Make sure there are no extra spaces
3. Restart your backend after changing `.env`

### Issue 4: Backend shows "Could not obtain connection to query JDBC database"

**Problem**: MySQL is not running or credentials are wrong.

**Solution**:
1. Start MySQL (XAMPP, WAMP, or MySQL Workbench)
2. Verify database exists: `gmail_inbox_manager`
3. Check username/password in `.env` match your MySQL config

### Issue 5: "Cross-Origin Request Blocked"

**Problem**: CORS configuration issue.

**Solution**:
Already configured in your backend! Just make sure:
- Backend is running on port 8080
- Frontend will run on port 4200
- If using different ports, update CORS settings

---

## 📱 Testing OAuth on Your Phone (Optional)

For testing on your phone/tablet:

1. **Find your computer's local IP**:
   - Windows: Run `ipconfig` in PowerShell, look for "IPv4 Address" (e.g., 192.168.1.100)
   - Mac/Linux: Run `ifconfig`, look for your local IP

2. **Update Google Cloud Console**:
   - Add to Authorized JavaScript origins: `http://YOUR_IP:8080`
   - Add to Redirect URIs: `http://YOUR_IP:8080/login/oauth2/code/google`

3. **Update backend**:
   - Add your IP to CORS allowed origins (already configured in CorsConfig)

4. **Access from phone**:
   - Open: `http://YOUR_IP:8080/oauth2/authorization/google`

---

## 🚀 Production Deployment

When deploying to production (future):

### 1. Get a Domain Name
- Example: `app.gmailinboxmanager.com`

### 2. Update Google Cloud Console
1. Add production domain to **Authorized domains** in OAuth consent screen
2. Update redirect URI to: `https://app.gmailinboxmanager.com/login/oauth2/code/google`
3. Add JavaScript origin: `https://app.gmailinboxmanager.com`

### 3. Update Backend
```env
FRONTEND_URL=https://app.gmailinboxmanager.com
```

### 4. Submit for Verification
1. Go to OAuth consent screen
2. Click "PUBLISH APP"
3. Submit for verification (Google will review your app)
4. This allows any Google user to log in (not just test users)

### 5. Generate Secure JWT Secret
```bash
# Windows PowerShell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

Use the output as your JWT_SECRET in production.

---

## 📊 What Happens During OAuth Flow

Understanding the process helps with debugging:

1. **User clicks "Sign in with Google"**
   - Frontend redirects to: `http://localhost:8080/oauth2/authorization/google`

2. **Backend redirects to Google**
   - Spring Security constructs authorization URL
   - Redirects to: `https://accounts.google.com/o/oauth2/v2/auth?client_id=...&redirect_uri=...&scope=...`

3. **User signs in and grants permissions**
   - User enters Google credentials
   - Google shows consent screen (requesting email, profile, gmail access)
   - User clicks "Allow"

4. **Google redirects back to backend**
   - Redirects to: `http://localhost:8080/login/oauth2/code/google?code=AUTHORIZATION_CODE`
   - Spring Security automatically handles this

5. **Backend exchanges code for tokens**
   - Backend sends code to Google's token endpoint
   - Receives access token and refresh token
   - Calls Google's userinfo endpoint to get user details

6. **Backend processes user**
   - CustomOAuth2UserService.java runs
   - Creates new user or updates existing user in database
   - Stores Google access token and refresh token

7. **Backend generates JWT token**
   - OAuth2SuccessHandler.java runs
   - Generates your app's JWT token and refresh token

8. **Redirect to frontend with tokens**
   - Redirects to: `http://localhost:4200/oauth2/redirect?token=JWT&refreshToken=REFRESH`
   - Frontend stores tokens and logs user in

---

## 🔐 Security Notes

### For Development:
✅ Using localhost is fine
✅ Test users only is secure
✅ Default JWT secret is okay for local testing

### For Production:
⚠️ **MUST** use HTTPS (not HTTP)
⚠️ **MUST** generate secure JWT secret
⚠️ **MUST** store secrets in secure environment variables (not in code)
⚠️ **MUST** submit app for Google verification
⚠️ **MUST** have privacy policy and terms of service
⚠️ **SHOULD** use a secrets manager (AWS Secrets Manager, Azure Key Vault, etc.)

---

## ✅ Verification Checklist

Before considering OAuth setup complete, verify:

- [ ] Google Cloud Project created
- [ ] Google+ API enabled
- [ ] Gmail API enabled
- [ ] OAuth consent screen configured
- [ ] Test users added (including your email)
- [ ] OAuth 2.0 Client ID created
- [ ] Client ID and Secret copied
- [ ] Redirect URI set to: `http://localhost:8080/login/oauth2/code/google`
- [ ] `.env` file created with credentials
- [ ] Backend restarted with new environment variables
- [ ] MySQL database running
- [ ] Can access: `http://localhost:8080/oauth2/authorization/google`
- [ ] Google login screen appears
- [ ] Can sign in with test user
- [ ] Redirects to frontend with tokens
- [ ] No console errors in backend logs

---

## 📞 Need Help?

**Common Resources:**
- Google OAuth Documentation: https://developers.google.com/identity/protocols/oauth2
- Spring Security OAuth: https://spring.io/guides/tutorials/spring-boot-oauth2
- Your backend Swagger: http://localhost:8080/swagger-ui.html

**Check these if stuck:**
1. Backend console logs (look for errors)
2. Browser console (F12 → Console tab)
3. Network tab (F12 → Network) to see request/response
4. MySQL is running and database exists
5. All environment variables are set correctly
6. No typos in Client ID/Secret

---

## 🎉 Success!

If you can navigate to `http://localhost:8080/oauth2/authorization/google` and see the Google login screen, **congratulations! OAuth is configured correctly!** 

Now you can proceed to build your Angular frontend using the prompts from FRONTEND_DEVELOPMENT_GUIDE.md.
