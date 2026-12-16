export function savedJobAction(id) {
  return `/api/saved-jobs/add/${encodeURIComponent(id)}`;
}

export function removeSavedJobAction(id) {
  return `/api/saved-jobs/delete/${encodeURIComponent(id)}`;
}
