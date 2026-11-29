/**
 * Tiny submit helper shared by the contact form and the footer newsletter.
 * With VITE_API_URL set it POSTs JSON to `${VITE_API_URL}${path}`;
 * without it, it simulates a short network round-trip so the UI is testable.
 */
export async function postJson(path: string, body: unknown): Promise<void> {
  const base = import.meta.env.VITE_API_URL
  if (!base) {
    await new Promise<void>((resolve) => window.setTimeout(resolve, 900))
    return
  }
  const response = await fetch(`${base.replace(/\/$/, '')}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!response.ok) throw new Error(`Request failed (${response.status})`)
}

export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value))
