# Amrutam Pharmaceuticals - Backend API

Node.js and Express.js backend server for Amrutam Pharmaceuticals mobile app.

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   ```bash
   cp .env.example .env
   ```

3. **Edit `.env` file**
   ```env
   PORT=3000
   ZEGO_APP_ID=your_zego_app_id
   ZEGO_APP_SIGN=your_zego_app_sign
   ```

## Running the Server

### Development Mode (with auto-reload)

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

The server will start on `http://localhost:3000` (or the port specified in `.env`)

## API Endpoints

### Base URL
```
http://localhost:3000
```

### Authentication

#### Login
```
POST /api/auth/login
Content-Type: application/json

Body:
{
  "email": "doctor@amrutam.com",
  "password": "doctor123",
  "userType": "doctor" // or "consumer"
}

Response:
{
  "success": true,
  "user": {
    "id": "1",
    "email": "doctor@amrutam.com",
    "name": "Dr. John Doe",
    "type": "doctor"
  },
  "token": "token_1_1234567890"
}
```

#### Get User Profile
```
GET /api/user/:id

Response:
{
  "id": "1",
  "email": "doctor@amrutam.com",
  "name": "Dr. John Doe",
  "type": "doctor"
}
```

### Doctor Endpoints

#### Get Appointments
```
GET /api/doctor/appointments?doctorId=1

Response:
[
  {
    "id": 1,
    "patientName": "John Smith",
    "time": "10:30 AM"
  }
]
```

#### Get Pending Calls
```
GET /api/doctor/pending-calls

Response:
[
  {
    "id": 1,
    "patientName": "John Smith",
    "time": "10:30 AM",
    "status": "pending"
  }
]
```

#### Start Call
```
POST /api/doctor/start-call
Content-Type: application/json

Body:
{
  "callId": 1,
  "doctorId": "1"
}

Response:
{
  "success": true,
  "call": {
    "id": 1,
    "doctorId": "1",
    "status": "active",
    "startTime": "2024-01-01T10:30:00.000Z"
  }
}
```

### Consumer Endpoints

#### Get Available Doctors
```
GET /api/consumer/doctors

Response:
[
  {
    "id": 1,
    "name": "Dr. John Doe",
    "specialization": "Cardiologist",
    "rating": 4.8,
    "available": true
  }
]
```

#### Request Call
```
POST /api/consumer/request-call
Content-Type: application/json

Body:
{
  "doctorId": 1,
  "consumerId": "2"
}

Response:
{
  "success": true,
  "callRequest": {
    "id": 1234567890,
    "doctorId": 1,
    "consumerId": "2",
    "status": "pending",
    "requestedAt": "2024-01-01T10:30:00.000Z"
  }
}
```

### Zego Cloud Endpoints

#### Generate Token
```
POST /api/zego/token
Content-Type: application/json

Body:
{
  "userId": "user123",
  "roomId": "room456"
}

Response:
{
  "token": "zego_token_user123_room456_1234567890",
  "appID": 1234567890,
  "appSign": "your_app_sign"
}
```

### Call Management

#### Get Call History
```
GET /api/calls/history?userId=1&userType=doctor

Response:
[
  {
    "id": 1,
    "doctorId": "1",
    "status": "ended",
    "startTime": "2024-01-01T10:30:00.000Z",
    "endTime": "2024-01-01T10:45:00.000Z"
  }
]
```

#### End Call
```
POST /api/calls/end
Content-Type: application/json

Body:
{
  "callId": 1
}

Response:
{
  "success": true,
  "call": {
    "id": 1,
    "status": "ended",
    "endTime": "2024-01-01T10:45:00.000Z"
  }
}
```

## Default Users

### Doctor
- Email: `doctor@amrutam.com`
- Password: `doctor123`
- ID: `1`

### Consumer
- Email: `consumer@amrutam.com`
- Password: `consumer123`
- ID: `2`

## Project Structure

```
backend/
├── server.js          # Main Express server
├── package.json       # Dependencies
├── .env              # Environment variables (create from .env.example)
└── .gitignore        # Git ignore file
```

## Dependencies

- **express**: Web framework
- **cors**: Cross-origin resource sharing
- **body-parser**: Request body parsing
- **dotenv**: Environment variable management
- **axios**: HTTP client (for external API calls)
- **nodemon**: Development auto-reload (dev dependency)

## Development

### Using Nodemon

The `npm run dev` command uses nodemon to automatically restart the server when files change.

### Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=3000
ZEGO_APP_ID=your_app_id_here
ZEGO_APP_SIGN=your_app_sign_here
```

## CORS Configuration

The server is configured to allow CORS from all origins. In production, restrict this to your frontend domain:

```javascript
app.use(cors({
  origin: 'https://your-frontend-domain.com'
}));
```

## Error Handling

The server includes error handling middleware that catches and logs errors, returning a 500 status with an error message.

## Data Storage

Currently, the server uses in-memory storage (arrays) for demonstration. In production:

- Use a database (MongoDB, PostgreSQL, etc.)
- Implement proper authentication (JWT tokens)
- Add data validation
- Implement rate limiting
- Add logging
- Use environment-specific configurations

## Security Considerations

For production, implement:

- JWT authentication
- Password hashing (bcrypt)
- Input validation and sanitization
- Rate limiting
- HTTPS
- Database connection security
- API key management

## Testing

You can test the API using:

- **Postman**: Import the endpoints
- **curl**: Command-line testing
- **Thunder Client**: VS Code extension
- **Frontend App**: Use the React Native app

Example curl command:

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"doctor@amrutam.com","password":"doctor123","userType":"doctor"}'
```

## Troubleshooting

### Port Already in Use

If port 3000 is already in use:

1. Change PORT in `.env` file
2. Or kill the process using port 3000:
   ```bash
   # Windows
   netstat -ano | findstr :3000
   taskkill /PID <PID> /F
   
   # Mac/Linux
   lsof -ti:3000 | xargs kill
   ```

### CORS Issues

If you encounter CORS errors:

- Verify CORS middleware is enabled
- Check frontend API URL matches backend URL
- Ensure proper headers in requests

## Notes

- This is a demo/assignment backend
- Uses in-memory storage (not persistent)
- No database integration
- Basic authentication (no password hashing)
- Suitable for development and testing only

For production, implement proper database, authentication, and security measures.

