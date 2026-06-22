const express = require('express');
const cors = require('cors');
const db = require('./db');

// Import routes
const speciesRoutes = require('./routes/species');
const habitatRoutes = require('./routes/habitats');
const animalRoutes = require('./routes/animals');
const staffRoutes = require('./routes/staff');
const visitorRoutes = require('./routes/visitors');
const medicalRecordRoutes = require('./routes/medicalRecords');

const app = express();
const PORT = process.env.PORT || 8000;

// Configure CORS rules to match front-end ports
const allowedOriginsRegex = /^http:\/\/(localhost|127\.0\.0\.1):(51[7-9]\d|5200)$/;
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like curl, server-to-server)
    // or matching the vite dev server port regex
    if (!origin || allowedOriginsRegex.test(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));

app.use(express.json());

// Log HTTP requests
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.originalUrl}`);
  next();
});

// Register API routes
app.use('/api/species', speciesRoutes);
app.use('/api/habitats', habitatRoutes);
app.use('/api/animals', animalRoutes);
app.use('/api/staff', staffRoutes);
app.use('/api/visitors', visitorRoutes);
app.use('/api/medical-records', medicalRecordRoutes);

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Wildlife Sanctuary Node.js Backend API is running!' });
});

// Default 404 handler for missing endpoints
app.use((req, res) => {
  res.status(404).json({ detail: 'Not found.' });
});

// Synchronize tables and start listening for connections
async function startServer() {
  try {
    // Verify database connection and synchronize tables
    await db.sync();
    
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server is listening on port ${PORT}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database or start the server:', error);
    process.exit(1);
  }
}

startServer();
