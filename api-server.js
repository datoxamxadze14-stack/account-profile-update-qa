const http = require('http');

let profile = {
  id: 1,
  fullName: 'Alex Morgan',
  email: 'alex@example.com',
  phone: '+995555123456'
};

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'GET' && req.url === '/api/profile') {
    res.writeHead(200);
    res.end(JSON.stringify(profile));
    return;
  }

  if (req.method === 'PUT' && req.url === '/api/profile') {
    let body = '';

    req.on('data', (chunk) => {
      body += chunk;
    });

    req.on('end', () => {
      let updatedProfile;

      try {
        updatedProfile = JSON.parse(body);
      } catch {
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'Invalid JSON' }));
        return;
      }

      if (
        typeof updatedProfile.fullName !== 'string' ||
        !updatedProfile.fullName.trim()
      ) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'Full name is required' }));
        return;
      }

      if (
        typeof updatedProfile.email !== 'string' ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(updatedProfile.email)
      ) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'Valid email is required' }));
        return;
      }

      if (
        updatedProfile.phone !== undefined &&
        typeof updatedProfile.phone !== 'string'
      ) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'Phone must be a string' }));
        return;
      }

      profile = {
        ...profile,
        fullName: updatedProfile.fullName.trim(),
        email: updatedProfile.email.trim(),
        phone: updatedProfile.phone ?? profile.phone
      };

      res.writeHead(200);
      res.end(JSON.stringify({
        message: 'Profile updated successfully',
        profile
      }));
    });

    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Route not found' }));
});

server.listen(3001, () => {
  console.log('Profile API running at http://localhost:3001');
});
