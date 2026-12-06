const express = require('express');
const jwt = require('jsonwebtoken');
const { getUserStore } = require('../config/db');

const router = express.Router();
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const sessionDurationMs = 30 * 24 * 60 * 60 * 1000;

function publicUser(user) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    company: user.company || '',
    phone: user.phone || '',
    role: user.role,
  };
}

function createSessionToken(user) {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET is not configured.');
  return jwt.sign({ id: user._id.toString() }, secret, { expiresIn: process.env.JWT_EXPIRE || '30d' });
}

function sendTokenResponse(user, statusCode, res) {
  const token = createSessionToken(user);
  res
    .status(statusCode)
    .cookie('token', token, {
      maxAge: sessionDurationMs,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
    })
    .json({ success: true, data: publicUser(user) });
}

function isDuplicateEmail(error) {
  return error?.code === 11000 && error?.keyPattern?.email;
}

router.post('/register', async (req, res) => {
  const { name, email, password, company = '', phone = '' } = req.body || {};
  const normalizedName = typeof name === 'string' ? name.trim() : '';
  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

  if (!normalizedName || normalizedName.length > 50) {
    return res.status(400).json({ success: false, message: 'Enter your name (up to 50 characters).' });
  }
  if (normalizedEmail.length > 254 || !emailPattern.test(normalizedEmail)) {
    return res.status(400).json({ success: false, message: 'Enter a valid email address.' });
  }
  if (typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password, 'utf8') > 72) {
    return res.status(400).json({ success: false, message: 'Password must be at least 8 characters and no more than 72 bytes.' });
  }
  if (typeof company !== 'string' || company.length > 100 || typeof phone !== 'string' || phone.length > 20) {
    return res.status(400).json({ success: false, message: 'Company or phone details exceed the allowed length.' });
  }

  try {
    const userStore = getUserStore();
    const existing = await userStore.findByEmail(normalizedEmail);
    if (existing) {
      return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
    }

    const user = await userStore.createUser({
      name: normalizedName,
      email: normalizedEmail,
      password,
      company: company.trim(),
      phone: phone.trim(),
    });
    return sendTokenResponse(user, 201, res);
  } catch (error) {
    if (isDuplicateEmail(error)) {
      return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
    }
    console.error('Account registration failed:', error.message);
    return res.status(500).json({ success: false, message: 'Unable to create your account right now. Please try again.' });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body || {};
  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
  if (!normalizedEmail || typeof password !== 'string' || !password) {
    return res.status(400).json({ success: false, message: 'Enter your email and password.' });
  }

  try {
    const user = await getUserStore().findByEmail(normalizedEmail, true);
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ success: false, message: 'Email or password is incorrect.' });
    }
    return sendTokenResponse(user, 200, res);
  } catch (error) {
    console.error('Account sign-in failed:', error.message);
    return res.status(500).json({ success: false, message: 'Unable to sign in right now. Please try again.' });
  }
});

router.get('/me', async (req, res) => {
  const authorization = req.get('authorization') || '';
  const bearerToken = /^Bearer\s+(.+)$/i.exec(authorization)?.[1];
  const token = req.cookies?.token || bearerToken;
  if (!token) {
    return res.status(204).end();
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.clearCookie('token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
    }).status(204).end();
  }

  try {
    const user = await getUserStore().findById(decoded.id);
    if (!user) {
      return res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
      }).status(204).end();
    }
    return res.status(200).json({ success: true, data: publicUser(user) });
  } catch (error) {
    console.error('Session lookup failed:', error.message);
    return res.status(500).json({ success: false, message: 'Unable to verify your session right now.' });
  }
});

router.post('/logout', (_req, res) => {
  res
    .clearCookie('token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
    })
    .status(200)
    .json({ success: true, message: 'Signed out.' });
});

module.exports = router;
