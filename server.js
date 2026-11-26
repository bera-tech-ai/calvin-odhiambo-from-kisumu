const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
}

// Load contacts from file or initialize empty array
const contactsFilePath = path.join(dataDir, 'contacts.json');
let contacts = [];
try {
  const data = fs.readFileSync(contactsFilePath, 'utf8');
  contacts = JSON.parse(data);
} catch (err) {
  contacts = [];
}

// POST /api/contact - store contact submission
app.post('/api/contact', (req, res) => {
  const { name, email, phone, message } = req.body;

  // Validation
  const errors = [];
  if (!name || typeof name !== 'string' || name.trim() === '') {
    errors.push('Name is required');
  }
  if (!email || typeof email !== 'string' || email.trim() === '') {
    errors.push('Email is required');
  }
  if (!message || typeof message !== 'string' || message.trim() === '') {
    errors.push('Message is required');
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  // Build contact object
  const contact = {
    id: Date.now(),
    name: name.trim(),
    email: email.trim(),
    phone: phone ? phone.trim() : '',
    message: message.trim(),
    timestamp: new Date().toISOString()
  };

  contacts.push(contact);

  // Save to file
  try {
    fs.writeFileSync(contactsFilePath, JSON.stringify(contacts, null, 2), 'utf8');
  } catch (err) {
    console.error('Error saving contacts:', err);
    return res.status(500).json({ success: false, message: 'Server error. Please try again later.' });
  }

  res.json({ success: true, message: 'Thank you! We will get back to you soon.' });
});

// GET /api/contacts - for debugging
app.get('/api/contacts', (req, res) => {
  res.json(contacts);
});

// Fallback: serve index.html for any other GET request (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});