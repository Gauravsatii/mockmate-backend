const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config(); // ✅ Load environment variables early

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

const interviewRoute = require('./routes/interview');

// Use the route
app.use('/api', interviewRoute);




// Port Setup
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
