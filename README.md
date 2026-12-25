# Umoja Community — Week 2: The Core Data Layer

NestJS + MongoDB + Mongoose implementation. This continues the Week 1 `umoja-community` project and keeps the global `/api` prefix.

## Requirements
- Node.js 20 or newer
- MongoDB running locally, or a MongoDB Atlas connection string

## Setup
1. Extract the ZIP and open the `umoja-community-week2` folder in VS Code.
2. Open a terminal in that folder.
3. Install dependencies: `npm install`
4. Copy `.env.example` to `.env` and set `MONGODB_URI` if needed.
5. Start MongoDB.
6. Run `npm run start:dev`.
7. Open `http://localhost:3000/api/communities`.

## API examples
Replace `USER_OBJECT_ID` and `COMMUNITY_OBJECT_ID` with real MongoDB IDs returned by the API.

### Create user
```bash
curl -X POST http://localhost:3000/api/users -H "Content-Type: application/json" -d '{"name":"Abdi Noor Abdullahi","email":"abdi@example.com","bio":"Community learner","location":"Dagahaley","skills":["Data entry","Microsoft Office","Python"]}'
```

### Get user
`GET http://localhost:3000/api/users/USER_OBJECT_ID`

### Create community (creator is automatically admin)
```bash
curl -X POST http://localhost:3000/api/communities -H "Content-Type: application/json" -d '{"name":"Education Community","description":"A community for learners","type":"Education","userId":"USER_OBJECT_ID"}'
```

### List and search communities
- `GET http://localhost:3000/api/communities`
- `GET http://localhost:3000/api/communities?search=education`

### Add member
```bash
curl -X POST http://localhost:3000/api/communities/COMMUNITY_OBJECT_ID/members -H "Content-Type: application/json" -d '{"userId":"USER_OBJECT_ID"}'
```

## Expected error behaviour
- Invalid ObjectId: `400 Bad Request`
- User/community not found: `404 Not Found`
- Duplicate email, community slug, or membership: `409 Conflict`
- Invalid body or unexpected properties: `400 Bad Request`

## Important notes
- Passwords and authentication are deliberately excluded; sign-in is next week's work.
- The acting user is temporarily provided as `userId` in the request body.
- MongoDB creates schema indexes automatically when connected. Wait for index creation before testing duplicate constraints.
- Community creation and admin membership insertion are two database writes in this learning assignment. Production systems should use a MongoDB transaction to make them atomic.

## Build
`npm run build`
