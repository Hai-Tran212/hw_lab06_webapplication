import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Get the custom header
  const apiKey = request.headers.get('x-api-key');
  const secretKey = process.env.API_SECRET_KEY || 'my-super-secret-key-12345';

  // Check if accessing the /api/secret endpoint
  if (request.nextUrl.pathname === '/api/secret') {
    // Verify the API key
    if (apiKey && apiKey === secretKey) {
      // Allow the request to proceed
      return NextResponse.next();
    } else {
      // Return 401 Unauthorized response
      return new NextResponse(
        JSON.stringify({
          error: 'Unauthorized',
          message: 'Invalid or missing x-api-key header',
          hint: 'Add x-api-key header with the correct secret value'
        }),
        {
          status: 401,
          headers: {
            'content-type': 'application/json',
          },
        }
      );
    }
  }

  // For all other routes, allow the request
  return NextResponse.next();
}

// Configure which routes the middleware should run on
export const config = {
  matcher: '/api/secret',
};
