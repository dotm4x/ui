/** What the platform's rate limiter binding offers. */
export interface TRateLimiter {
  limit: (options: { key: string }) => Promise<{ success: boolean }>
}

/** The largest request the tools need: a stylesheet to check, and room around it. */
const maximumBytes = 64 * 1024

/** The answer to a request that has to be turned away, or nothing when it may go on. */
export async function refusal(
  request: Request,
  limiter: TRateLimiter | undefined,
): Promise<Response | undefined> {
  if (Number(request.headers.get('content-length') ?? 0) > maximumBytes) {
    return new Response('The request is too large.', { status: 413 })
  }

  // The server is public and without accounts, so the address is what there is to count by.
  const key = request.headers.get('cf-connecting-ip') ?? 'unknown'

  if (limiter && !(await limiter.limit({ key })).success) {
    return new Response('Too many requests. Try again in a minute.', {
      status: 429,
      headers: { 'retry-after': '60' },
    })
  }

  return undefined
}
