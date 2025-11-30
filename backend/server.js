const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Dummy data storage (in production, use a database)
let users = [
  { id: '1', email: 'doctor@amrutam.com', password: 'doctor123', name: 'Dr. John Doe', type: 'doctor' },
  { id: '2', email: 'consumer@amrutam.com', password: 'consumer123', name: 'John Consumer', type: 'consumer' },
];

let appointments = [];
let calls = [];

// Routes

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Amrutam Pharmaceuticals API is running' });
});

// Authentication
app.post('/api/auth/login', (req, res) => {
  const { email, password, userType } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const user = users.find(
    (u) => u.email === email && u.password === password && u.type === userType
  );

  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // Remove password from response
  const { password: _, ...userWithoutPassword } = user;
  res.json({
    success: true,
    user: userWithoutPassword,
    token: `token_${user.id}_${Date.now()}`,
  });
});

// Get user profile
app.get('/api/user/:id', (req, res) => {
  const { id } = req.params;
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  const { password: _, ...userWithoutPassword } = user;
  res.json(userWithoutPassword);
});

// Doctor routes
app.get('/api/doctor/appointments', (req, res) => {
  const doctorAppointments = appointments.filter((a) => a.doctorId === req.query.doctorId);
  res.json(doctorAppointments);
});

app.get('/api/doctor/pending-calls', (req, res) => {
  const pendingCalls = [
    { id: 1, patientName: 'John Smith', time: '10:30 AM', status: 'pending' },
    { id: 2, patientName: 'Sarah Johnson', time: '11:00 AM', status: 'pending' },
    { id: 3, patientName: 'Mike Davis', time: '11:30 AM', status: 'pending' },
  ];
  res.json(pendingCalls);
});

app.post('/api/doctor/start-call', (req, res) => {
  const { callId, doctorId } = req.body;
  const call = {
    id: callId,
    doctorId,
    status: 'active',
    startTime: new Date().toISOString(),
  };
  calls.push(call);
  res.json({ success: true, call });
});

// Consumer routes
app.get('/api/consumer/doctors', (req, res) => {
  const availableDoctors = [
    { id: 1, name: 'Dr. John Doe', specialization: 'Cardiologist', rating: 4.8, available: true },
    { id: 2, name: 'Dr. Sarah Smith', specialization: 'Dermatologist', rating: 4.9, available: true },
    { id: 3, name: 'Dr. Mike Johnson', specialization: 'Pediatrician', rating: 4.7, available: true },
  ];
  res.json(availableDoctors);
});

app.post('/api/consumer/request-call', (req, res) => {
  const { doctorId, consumerId } = req.body;
  const callRequest = {
    id: Date.now(),
    doctorId,
    consumerId,
    status: 'pending',
    requestedAt: new Date().toISOString(),
  };
  calls.push(callRequest);
  res.json({ success: true, callRequest });
});

// Zego token generation (helper endpoint)
app.post('/api/zego/token', (req, res) => {
  const { userId, roomId } = req.body;
  
  // In production, generate actual Zego token using Zego SDK
  // For now, return a dummy token
  const token = `zego_token_${userId}_${roomId}_${Date.now()}`;
  
  res.json({
    token,
    appID: process.env.ZEGO_APP_ID || 0,
    appSign: process.env.ZEGO_APP_SIGN || '',
  });
});

// Call history
app.get('/api/calls/history', (req, res) => {
  const { userId, userType } = req.query;
  let userCalls = [];

  if (userType === 'doctor') {
    userCalls = calls.filter((c) => c.doctorId === userId);
  } else {
    userCalls = calls.filter((c) => c.consumerId === userId);
  }

  res.json(userCalls);
});

// End call
app.post('/api/calls/end', (req, res) => {
  const { callId } = req.body;
  const call = calls.find((c) => c.id === callId);

  if (call) {
    call.status = 'ended';
    call.endTime = new Date().toISOString();
    res.json({ success: true, call });
  } else {
    res.status(404).json({ error: 'Call not found' });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API endpoint: http://localhost:${PORT}`);
});

