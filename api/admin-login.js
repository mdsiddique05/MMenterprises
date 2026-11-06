import {
  createSessionCookie,
  credentialsConfigured,
  readJsonBody,
  safeEqual,
  sendJson
} from '../server/admin-auth.js';

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return sendJson(response, 405, { error: 'Method not allowed.' });
  }

  if (!credentialsConfigured()) {
    return sendJson(response, 503, { error: 'Admin credentials are not configured on the server.' });
  }

  let credentials;
  try {
    credentials = await readJsonBody(request);
  } catch {
    return sendJson(response, 400, { error: 'Invalid request body.' });
  }

  const username = typeof credentials?.username === 'string' ? credentials.username : '';
  const password = typeof credentials?.password === 'string' ? credentials.password : '';
  if (
    !safeEqual(username, process.env.ADMIN_USERNAME) ||
    !safeEqual(password, process.env.ADMIN_PASSWORD)
  ) {
    return sendJson(response, 401, { error: 'Invalid username or password.' });
  }

  return sendJson(response, 200, { username }, {
    'Set-Cookie': createSessionCookie(username, request)
  });
}
