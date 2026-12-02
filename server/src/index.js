const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth.routes');
const visitorRoutes = require('./routes/visitor.routes');
const billingRoutes = require('./routes/billing.routes');
const ticketRoutes = require('./routes/ticket.routes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/visitors', visitorRoutes);
app.use('/api/billing', billingRoutes);
app.use('/api/tickets', ticketRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'NivasBook API Service', timestamp: new Date() });
});

app.listen(PORT, () => {
  console.log(`[NivasBook Server] running on http://localhost:${PORT}`);
});
