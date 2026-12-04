// Server-side environment variable reader compatible with both Astro dev/Vite and Vercel Node runtime

export function getServerEnv(key: string): string | undefined {
  if (typeof process !== 'undefined' && process.env && process.env[key] !== undefined) {
    return process.env[key];
  }
  const metaEnv = import.meta.env as Record<string, string | undefined>;
  return metaEnv[key];
}
