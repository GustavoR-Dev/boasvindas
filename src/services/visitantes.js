const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/boasvindas/api'

export async function submitVisitante(payload) {
  const res = await fetch(`${API_BASE_URL}/submit.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  const data = await res.json().catch(() => ({}))

  return { ok: res.ok, data }
}