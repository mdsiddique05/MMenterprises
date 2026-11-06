import { expiredSessionCookie, sendJson } from '../server/admin-auth.js';

export default function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return sendJson(response, 405, { error: 'Method not allowed.' });
  }

  return sendJson(response, 200, { success: true }, {
    'Set-Cookie': expiredSessionCookie(request)
  });
}
