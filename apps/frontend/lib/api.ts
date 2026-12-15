const API_PREFIX = "/api";

export async function apiFetch<T>(path: string): Promise<T> {
  const response = await fetch(`${API_PREFIX}${path}`);

  if (!response.ok) {
    throw new Error(`Erreur API ${response.status} sur ${path}`);
  }

  return response.json() as Promise<T>;
}
