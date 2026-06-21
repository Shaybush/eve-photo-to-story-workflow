# Authentication Flow Test Guide

## What Has Been Implemented

### ✅ Enhanced API Client (`@client/lib/api.ts`)
- **Memory-only access token storage** - tokens never stored in localStorage
- **Automatic token refresh** using HttpOnly refresh cookies
- **Request queuing** during token refresh to prevent duplicate refresh calls
- **Backward compatibility** - automatically migrates existing tokens from localStorage to memory

### ✅ Updated Login Flow (`@client/app/(auth)/login/`)
- **Enhanced login endpoint** - uses `/api/v1/enhanced-login` instead of `/api/v1/login`
- **Automatic token management** - ApiClient handles token storage automatically
- **HttpOnly cookie support** - refresh tokens managed by server via secure cookies

## How It Works

### 1. Login Process
```
User logs in → Enhanced Login API → Server returns:
  - Access token (15min, stored in memory)
  - Refresh token (30 days, stored in HttpOnly cookie)
  - User details
```

### 2. API Requests
```
API Request → Check access token → Add Authorization header → Send request
```

### 3. Token Refresh (Automatic)
```
API Request returns 401 → Queue pending requests → Call refresh endpoint → 
Get new access token → Retry queued requests with new token
```

### 4. Logout
```
User logs out → Clear memory token → Call logout API → Server clears HttpOnly cookie
```

## Testing Instructions

### 1. **Test Login**
1. Start the server: `uv run python app.py` (from server directory)
2. Start the client: `pnpm dev` (from client directory)
3. Go to `/login` page
4. Enter valid credentials
5. ✅ Should redirect to dashboard
6. ✅ Access token should be stored in memory (not localStorage)
7. ✅ Refresh token cookie should be set (check DevTools → Network → Cookies)

### 2. **Test Token Refresh**
1. After successful login, open DevTools → Network tab
2. Make API calls (navigate around the app)
3. Wait 15+ minutes or manually expire the token
4. Make another API call
5. ✅ Should see a call to `/api/v1/refresh-token`
6. ✅ Should see the original request retry with new token
7. ✅ App should continue working without user intervention

### 3. **Test Concurrent Requests During Refresh**
1. In browser console, run:
```javascript
// Make multiple simultaneous requests
Promise.all([
  fetch('/api/v1/some-endpoint'),
  fetch('/api/v1/another-endpoint'),
  fetch('/api/v1/third-endpoint')
]).then(responses => console.log('All requests completed:', responses));
```
2. ✅ Should only see one refresh token call
3. ✅ All requests should complete successfully

### 4. **Test Logout**
1. After login, click logout
2. ✅ Should clear access token from memory
3. ✅ Should clear refresh cookie
4. ✅ Should redirect to login page
5. ✅ Subsequent API calls should return 401

## Security Features Implemented

### ✅ **Memory-Only Storage**
- Access tokens never touch localStorage/sessionStorage
- Tokens are lost on page refresh (by design - forces token refresh)
- Protection against XSS token theft

### ✅ **HttpOnly Refresh Tokens**
- Refresh tokens stored in secure, HttpOnly cookies
- Not accessible to JavaScript (XSS protection)
- Automatically sent with requests to same domain

### ✅ **Automatic Token Rotation**
- New access token generated on every refresh
- Old tokens immediately invalidated
- Reduces impact of token compromise

### ✅ **Request Queuing**
- Prevents multiple simultaneous refresh calls
- Ensures all pending requests use new token
- Maintains app responsiveness during refresh

## Migration Notes

### For Existing Code
- ✅ **No changes required** for existing components using `useApiClient()`
- ✅ **Automatic migration** from localStorage to memory storage
- ✅ **Same API** for all HTTP methods (get, post, put, delete)

### For New Development
- Use `apiClient.setAccessToken(token)` after login
- Don't manually manage localStorage tokens
- HttpOnly cookies are handled automatically

## Troubleshooting

### Common Issues
1. **CORS errors**: Ensure `withCredentials: true` in axios config
2. **Cookie not sent**: Check SameSite and Domain settings on server
3. **Redirect loop**: Check that login endpoint returns proper token
4. **Token not refreshing**: Verify server refresh endpoint works

### Debug Steps
1. Check Network tab for refresh token calls
2. Verify cookies are being sent/received
3. Check server logs for refresh endpoint
4. Ensure server JWT configuration matches client expectations

This implementation provides enterprise-grade security while maintaining a seamless user experience!