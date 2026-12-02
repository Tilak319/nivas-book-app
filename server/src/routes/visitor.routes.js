const express = require('express');
const router = express.Router();

let visitors = [
  { id: '1', visitor_name: 'Amit Kumar', phone: '9876543210', vehicle_number: 'DL-01-AB-1234', entry_code: '8492', status: 'EXPECTED', flat: 'A-304' },
  { id: '2', visitor_name: 'Sunita Devi (Maid)', phone: '9812345678', vehicle_number: 'N/A', entry_code: '1102', status: 'CHECKED_IN', flat: 'A-304' }
];

router.get('/', (req, res) => {
  res.json(visitors);
});

router.post('/pre-approve', (req, res) => {
  const { visitor_name, phone, vehicle_number, flat } = req.body;
  const entry_code = Math.floor(1000 + Math.random() * 9000).toString();
  const newVisitor = {
    id: Date.now().toString(),
    visitor_name,
    phone,
    vehicle_number: vehicle_number || 'N/A',
    entry_code,
    status: 'EXPECTED',
    flat: flat || 'A-304',
    created_at: new Date()
  };
  visitors.unshift(newVisitor);
  res.status(201).json(newVisitor);
});

router.post('/verify-code', (req, res) => {
  const { entry_code } = req.body;
  const visitor = visitors.find(v => v.entry_code === entry_code && v.status === 'EXPECTED');
  if (!visitor) {
    return res.status(404).json({ success: false, message: 'Invalid or expired entry code' });
  }
  visitor.status = 'CHECKED_IN';
  visitor.check_in_time = new Date();
  res.json({ success: true, message: 'Visitor entry verified', visitor });
});

module.exports = router;
