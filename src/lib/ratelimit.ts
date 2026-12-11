import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const ratelimit = new Ratelimit({
  // reads UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN from .env.local
  redis: Redis.fromEnv(),
  // at most 5 requests in any 10 second window
  limiter: Ratelimit.slidingWindow(5, "10 s"),
});

export async function checkRateLimit(ip: string): Promise<boolean> {
  const { success } = await ratelimit.limit(ip);
  return success;
}
