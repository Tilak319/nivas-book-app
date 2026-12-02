const express = require('express');
const router = express.Router();

const invoices = [
  { id: 'INV-101', flat: 'A-101', resident: 'R. Sharma', amount: 3500, due_date: '2026-12-05', status: 'PAID', billing_period: 'Nov 2026' },
  { id: 'INV-102', flat: 'B-402', resident: 'V. Patel', amount: 3500, due_date: '2026-12-05', status: 'OVERDUE', billing_period: 'Nov 2026' },
  { id: 'INV-103', flat: 'A-304', resident: 'Tilak Rajora', amount: 3500, due_date: '2026-12-10', status: 'PENDING', billing_period: 'Nov 2026' }
];

router.get('/', (req, res) => {
  res.json(invoices);
});

router.post('/pay/:id', (req, res) => {
  const invoice = invoices.find(i => i.id === req.params.id);
  if (!invoice) return res.status(404).json({ error: 'Invoice not found' });
  invoice.status = 'PAID';
  res.json({ message: 'Payment successful', invoice });
});

module.exports = router;
