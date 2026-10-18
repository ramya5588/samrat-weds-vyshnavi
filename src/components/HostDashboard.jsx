import React, { useEffect, useMemo, useState } from 'react';
import { X, Download, Search, Users, Heart, Info } from 'lucide-react';
import { exportRsvpsToJson, getStoredRsvps } from '../utils/storage';
import useModalA11y from '../hooks/useModalA11y';

export default function HostDashboard({ isOpen, onClose }) {
  const [rsvps, setRsvps] = useState([]);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const dialogRef = useModalA11y(isOpen, onClose);

  useEffect(() => {
    if (!isOpen) return undefined;
    const refresh = () => setRsvps(getStoredRsvps());
    refresh();
    window.addEventListener('wedding:rsvp-saved', refresh);
    return () => window.removeEventListener('wedding:rsvp-saved', refresh);
  }, [isOpen]);

  const filtered = useMemo(() => rsvps.filter((rsvp) => {
    const searchable = `${rsvp.fullName} ${rsvp.email || ''}`.toLowerCase();
    return searchable.includes(query.toLowerCase()) && (filter === 'all' || rsvp.attending === filter);
  }), [rsvps, query, filter]);
  const attending = rsvps.filter((r) => r.attending === 'yes').reduce((sum, r) => sum + Number(r.guestCount || 1), 0);

  if (!isOpen) return null;
  return <div className="modal-backdrop" onMouseDown={(e)=>e.target===e.currentTarget&&onClose()}>
    <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="responses-title" className="host-dialog">
      <div className="host-header"><div><p>On-device utility</p><h2 id="responses-title">RSVP responses</h2></div><button onClick={onClose} aria-label="Close response viewer"><X/></button></div>
      <div className="privacy-notice"><Info/><p><strong>Private to this browser:</strong> this prototype stores responses only on this device. For invitations sent to guests, connect a protected RSVP service before publishing.</p></div>
      <div className="host-metrics"><article><Users/><strong>{attending}</strong><span>Attending guests</span></article><article><Heart/><strong>{rsvps.length}</strong><span>Responses saved</span></article></div>
      <div className="host-toolbar"><label><Search/><span className="sr-only">Search responses</span><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search name or contact"/></label><select value={filter} onChange={(e)=>setFilter(e.target.value)} aria-label="Filter responses"><option value="all">All responses</option><option value="yes">Attending</option><option value="no">Declined</option></select><button onClick={exportRsvpsToJson} disabled={!rsvps.length}><Download/>Export JSON</button></div>
      <div className="response-list">{filtered.length ? filtered.map((r)=><article key={r.id}><div><h3>{r.fullName}</h3><p>{r.email || 'No contact provided'}</p></div><span className={r.attending==='yes'?'yes':'no'}>{r.attending==='yes'?`${r.guestCount} attending`:'Declined'}</span>{r.message&&<blockquote>“{r.message}”</blockquote>}</article>) : <div className="empty-state"><Heart/><h3>No responses here yet</h3><p>Submitted RSVPs from this browser will appear here.</p></div>}</div>
    </div>
  </div>;
}
