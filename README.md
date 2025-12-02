# Profile Token Management System (POC)

## Overview
This Proof of Concept demonstrates how a single user with multiple logins/profiles can store multiple tokens and update any profile without logging in again.

## Core Features
- Store list of `{ profileId, token }`
- Update a single profile using stored token
- Bulk update multiple profiles
- No login required (POC uses fixed OWNER_ID)

## Tech Stack
- Node.js
- Express.js
- MongoDB (Mongoose)
- TypeScript

## Run Instructions
1. Install dependencies:
    ```bash
    npm install
    ```
2. Start MongoDB locally.
3. Run in development:
    ```bash
    npm run dev
    ```
4. Build for production:
    ```bash
    npm run build
    ```
5. Start production server:
    ```bash
    npm start
    ```

## API Endpoints

### 1. Store tokens
POST `/profiles/tokens`

Body:
```json
{
"profiles": [
 { "profileId": "p1", "token": "token1" },
 { "profileId": "p2", "token": "token2" }
]
}
```
### 2. Update single profile
PUT `/profiles/:profileId`
Body:
```json
{
  "updateData": {
    "status": "active"
  }
}
```
## Notes
- This POC simulates external API updates by printing token usage.
- In real production, updateProfile() would call actual external services.
