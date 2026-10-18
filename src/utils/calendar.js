import { wedding } from '../config/wedding';

const escapeIcs = (value = '') => String(value)
  .replace(/\\/g, '\\\\')
  .replace(/\r?\n/g, '\\n')
  .replace(/,/g, '\\,')
  .replace(/;/g, '\\;');

export const createGoogleCalendarUrl = (event) => {
  const { title, details, location, startTime, endTime } = event;
  
  const formatDate = (isoString) => {
    return new Date(isoString).toISOString().replace(/-|:|\.\d\d\d/g, '');
  };

  const start = formatDate(startTime);
  const end = formatDate(endTime);

  const url = new URL('https://calendar.google.com/calendar/render');
  url.searchParams.append('action', 'TEMPLATE');
  url.searchParams.append('text', title);
  url.searchParams.append('details', details);
  url.searchParams.append('location', location);
  url.searchParams.append('dates', `${start}/${end}`);

  return url.toString();
};

export const downloadIcsFile = (event) => {
  const { title, details, location, startTime, endTime } = event;

  const formatDate = (isoString) => {
    return new Date(isoString).toISOString().replace(/-|:|\.\d\d\d/g, '').slice(0, 15) + 'Z';
  };

  const icsData = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${wedding.couple.displayName} Wedding//EN`,
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}-${Math.random().toString(36).slice(2)}@samrat-vyshnavi-wedding`,
    `DTSTAMP:${formatDate(new Date().toISOString())}`,
    `SUMMARY:${escapeIcs(title)}`,
    `DESCRIPTION:${escapeIcs(details)}`,
    `LOCATION:${escapeIcs(location)}`,
    `DTSTART:${formatDate(startTime)}`,
    `DTEND:${formatDate(endTime)}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  const objectUrl = window.URL.createObjectURL(blob);
  link.href = objectUrl;
  link.setAttribute('download', `${title.replace(/\s+/g, '_')}.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(objectUrl);
};
