const express = require('express');
const router = express.Router();

const tickets = [
  { id: 'TCK-1', flat: 'A-304', title: 'Elevator Maintenance Issue', category: 'Electrical', status: 'IN_PROGRESS', date: '2026-11-28' },
  { id: 'TCK-2', flat: 'B-201', title: 'Water Leakage in Main Line', category: 'Plumbing', status: 'OPEN', date: '2026-11-30' }
];

router.get('/', (req, res) => {
  res.json(tickets);
});

router.post('/', (req, res) => {
  const { title, category, description, flat } = req.body;
  const newTicket = {
    id: `TCK-${tickets.length + 1}`,
    flat: flat || 'A-304',
    title,
    category,
    description,
    status: 'OPEN',
    date: new Date().toISOString().split('T')[0]
  };
  tickets.unshift(newTicket);
  res.status(201).json(newTicket);
});

module.exports = router;
