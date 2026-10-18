const RSVP_KEY = 'samrat_vyshnavi_rsvps_v1';

export const getStoredRsvps = () => {
  try {
    const data = localStorage.getItem(RSVP_KEY);
    const parsed = data ? JSON.parse(data) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Unable to read saved RSVPs', error);
    return [];
  }
};

export const saveRsvp = (rsvpData) => {
  try {
    const current = getStoredRsvps();
    const identity = (rsvpData.email || rsvpData.fullName).trim().toLowerCase();
    const existing = current.find((entry) => (entry.email || entry.fullName).trim().toLowerCase() === identity);
    const entry = {
      ...rsvpData,
      id: existing?.id || `rsvp_${crypto.randomUUID?.() || Date.now()}`,
      submittedAt: new Date().toISOString(),
    };
    const updated = [entry, ...current.filter((item) => item.id !== existing?.id)];
    localStorage.setItem(RSVP_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('wedding:rsvp-saved'));
    return entry;
  } catch (error) {
    console.error('Unable to save RSVP', error);
    return null;
  }
};

export const exportRsvpsToJson = () => {
  const blob = new Blob([JSON.stringify(getStoredRsvps(), null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `samrat_vyshnavi_rsvps_${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
};
