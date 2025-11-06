
export function success(data: any) {
  return { ok: true, data };
}
export function failure(error: any) {
  return { ok: false, error: error?.message || String(error) };
}
