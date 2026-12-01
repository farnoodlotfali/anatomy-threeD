export function Icon({ name, className = '', ...props }) {
  const paths = {
    search: <><circle cx="10.8" cy="10.8" r="7.4" /><path d="m16.3 16.3 4.5 4.5" /></>,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    'arrow-right': <><circle cx="12" cy="12" r="9.5" fill="currentColor" stroke="none" /><path d="M8 12h8m-4-4 4 4-4 4" stroke="var(--viewer-bg)" /></>,
    'arrow-left': <><circle cx="12" cy="12" r="9.5" fill="currentColor" stroke="none" /><path d="M16 12H8m4-4-4 4 4 4" stroke="var(--viewer-bg)" /></>,
    'arrow-up': <><circle cx="12" cy="12" r="9.5" fill="currentColor" stroke="none" /><path d="M12 16V8m-4 4 4-4 4 4" stroke="var(--viewer-bg)" /></>,
    'arrow-down': <><circle cx="12" cy="12" r="9.5" fill="currentColor" stroke="none" /><path d="M12 8v8m-4-4 4 4 4-4" stroke="var(--viewer-bg)" /></>,
    male: <><circle cx="11" cy="13" r="7.5" /><path d="m16.2 7.8 4-4m-5 0h5v5M8 12v.1m6-.1v.1m-6 3c1.5 1.5 3.5 1.5 5 0M5 8.5l3 1L10 6" /></>,
    female: <><circle cx="12" cy="10" r="7.5" /><path d="M12 17.5V22m-3-2h6M6 6l3 2 3-4 3 4 3-2M9 10v.1m6-.1v.1m-6 3c1.5 1.5 3.5 1.5 5 0" /></>,
    expand: <><rect x="3" y="3" width="18" height="18" rx="5" fill="currentColor" stroke="none" /><path d="M7 12V7h5m-5 5 5-5m5 5v5h-5m5-5-5 5" stroke="var(--viewer-bg)" strokeWidth="1.7" /></>,
    'hide-labels': <><circle cx="12" cy="12" r="9" fill="currentColor" stroke="none" /><path d="M8.5 12h7" stroke="var(--viewer-bg)" strokeWidth="2" /></>,
    'show-labels': <><circle cx="12" cy="12" r="9" fill="currentColor" stroke="none" /><path d="M8 12h8m-4-4v8" stroke="var(--viewer-bg)" strokeWidth="2" /></>,
    home: <><path d="m4.5 9 6-5a2.5 2.5 0 0 1 3 0l6 5a3 3 0 0 1 1 2.3l-.8 7.2A2.8 2.8 0 0 1 17 21H7a2.8 2.8 0 0 1-2.7-2.5l-.8-7.2A3 3 0 0 1 4.5 9Z" /><circle cx="12" cy="13" r="2.4" /></>,
    clipboard: <><path d="M9 4H7a3 3 0 0 0-3 3v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a3 3 0 0 0-3-3h-2" /><rect x="8" y="2" width="8" height="5" rx="2" /><path d="M8 11h8m-8 4h8m-8 3h5" /></>,
    calendar: <><path d="M8 3v4m8-4v4M6 5h13a2 2 0 0 1 2 2l-2 12a2.5 2.5 0 0 1-2.5 2H4a2 2 0 0 1-2-2L4 7a2 2 0 0 1 2-2ZM4 10h16m-12 4h2m4 0h2m-9 3h2m4 0h2" /></>,
    chat: <><path d="M8 4V3a1 1 0 0 1 1-1h9a3 3 0 0 1 3 3v6a2 2 0 0 1-2 2h-2" /><path d="M5 7h9a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-3l-5 3v-3H5a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3Z" /></>,
    profile: <><rect x="3.5" y="2.5" width="17" height="19" rx="4" /><circle cx="12" cy="9" r="3" /><path d="M6.5 20v-1a5.5 5.5 0 0 1 11 0v1" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    plus: <path d="M12 5v14M5 12h14" />,
    minus: <path d="M5 12h14" />,
    body: <><circle cx="12" cy="4.5" r="2.5" /><path d="M9 9h6l3 7m-9-7-3 7m3-7 1 7-2 6m7-13-1 7 2 6m-6-6h4" /></>,
  }
  return <svg className={`icon ${className}`} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name] || paths.body}</svg>
}
