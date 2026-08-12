interface RetryOptions {
  attempts?: number;
  baseDelayMs?: number;
}

/**
 * Retries an async operation with exponential backoff + random jitter,
 * mirroring the "Activation Curve" retry pattern from the brief
 * (delay = multiplier * 2^attempt +/- random_jitter).
 */
export async function withRetry<T>(
  fn: () => Promise<T>,
  { attempts = 3, baseDelayMs = 500 }: RetryOptions = {}
): Promise<T> {
  let lastError: unknown;

  for (let attempt = 0; attempt < attempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (attempt === attempts - 1) break;
      const jitter = Math.random() * baseDelayMs;
      const delay = baseDelayMs * 2 ** attempt + jitter;
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  throw lastError;
}
