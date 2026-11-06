import { credentialsConfigured, getSession, sendJson } from '../server/admin-auth.js';

export default function handler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return sendJson(response, 405, { error: 'Method not allowed.' });
  }

  if (!credentialsConfigured()) {
    return sendJson(response, 503, { error: 'Admin credentials are not configured on the server.' });
  }

  const session = getSession(request);
  if (!session) {
    return sendJson(response, 200, { authenticated: false });
  }

  return sendJson(response, 200, { authenticated: true, username: session.username });
}
