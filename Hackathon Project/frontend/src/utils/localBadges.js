const STORAGE_KEYS = ['gasghost.localBadges', 'gaslesspass.localBadges'];

function parseJsonSafe(value) {
  if (!value) {
    return [];
  }

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getLocalBadges() {
  return STORAGE_KEYS.flatMap((storageKey) => parseJsonSafe(window.localStorage.getItem(storageKey)));
}

export function getLocalBadgesByOwnerAddress(ownerAddress, contractAddress) {
  if (!ownerAddress || !contractAddress) {
    return [];
  }

  return getLocalBadges().filter(
    (badge) =>
      badge.ownerAddress?.toLowerCase() === ownerAddress.toLowerCase() &&
      badge.contractAddress?.toLowerCase() === contractAddress.toLowerCase(),
  );
}

export function storeLocalBadge(badge) {
  if (!badge || !badge.txHash) {
    return;
  }

  try {
    const existing = getLocalBadges();
    const unique = [badge, ...existing.filter((item) => item.txHash !== badge.txHash || item.tokenId !== badge.tokenId)];
    window.localStorage.setItem('gasghost.localBadges', JSON.stringify(unique.slice(0, 50)));
  } catch {
    // Ignore storage errors.
  }
}
