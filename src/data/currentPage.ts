export function isCurrentPage(path: string | undefined) {
  return path !== undefined && window.location.pathname.replace(/\/$/, '') === path;
}

