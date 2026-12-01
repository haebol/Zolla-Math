interface PagesEnv {
  ADMIN_PASSCODE?: string;
}

interface PagesRequestContext {
  request: Request;
  env: PagesEnv;
}

async function sha256Bytes(value: string): Promise<Uint8Array> {
  const encoded = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  return new Uint8Array(digest);
}

function constantTimeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export async function onRequestPost(context: PagesRequestContext): Promise<Response> {
  const expected =
    typeof context.env.ADMIN_PASSCODE === 'string'
      ? context.env.ADMIN_PASSCODE.trim()
      : '';

  if (!expected) {
    return jsonResponse(
      { ok: false, error: 'ADMIN_PASSCODE_NOT_CONFIGURED' },
      503
    );
  }

  let submitted = '';
  try {
    const payload = (await context.request.json()) as { passcode?: unknown };
    submitted = typeof payload?.passcode === 'string' ? payload.passcode.trim() : '';
  } catch {
    return jsonResponse({ ok: false, error: 'INVALID_REQUEST' }, 400);
  }

  if (!submitted) {
    return jsonResponse({ ok: false, error: 'INVALID_PASSCODE' }, 400);
  }

  const [submittedDigest, expectedDigest] = await Promise.all([
    sha256Bytes(submitted),
    sha256Bytes(expected),
  ]);

  if (!constantTimeEqual(submittedDigest, expectedDigest)) {
    return jsonResponse({ ok: false, error: 'INVALID_PASSCODE' }, 401);
  }

  return jsonResponse({ ok: true }, 200);
}
