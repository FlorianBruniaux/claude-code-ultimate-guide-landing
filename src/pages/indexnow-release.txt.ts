import type { APIRoute } from 'astro'

// Tie checks on the canonical host to the deployed commit and, for scheduled
// Pages builds, to the specific run which pulled the upstream guide.
export const GET: APIRoute = () => {
  const sha = process.env.VERCEL_GIT_COMMIT_SHA || process.env.GITHUB_SHA || 'local'
  const run = process.env.VERCEL ? '' : process.env.GITHUB_RUN_ID
  const marker = run ? [sha, run, process.env.GITHUB_RUN_ATTEMPT].join(':') : sha
  return new Response(marker + '\n', { headers: { 'Content-Type': 'text/plain' } })
}
