# OAuth Setup Guide (Google / YouTube APIs)

1. Go to Google Cloud Console and create a new project.
2. Enable APIs: YouTube Data API v3 and YouTube Analytics API.
3. Configure OAuth consent screen (External or Internal depending on users).
4. Create OAuth 2.0 Client ID (Web application) and add redirect URI(s):
   - `http://localhost:4000/auth/google/callback`
5. Copy `CLIENT_ID` and `CLIENT_SECRET` into `backend/.env`.
6. In development, you can use `http://localhost:3000` as the frontend origin.

Notes:
- For upload and managing scopes you may need verification by Google if you request sensitive scopes.
- Use `access_type=offline` to obtain refresh tokens.
