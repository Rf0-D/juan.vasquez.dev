const paths = {
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  mail: '<rect x="2.5" y="4.5" width="19" height="15" rx="2.4"/><path d="m3.5 6 8.5 6.4L20.5 6"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
  linkedin: '<g stroke="none" fill="currentColor"><path d="M20 2H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2ZM8 19H5V9h3ZM6.5 7.6a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 19h-3v-5c0-1.2-.2-2.4-1.65-2.4-1.5 0-1.85 1.1-1.85 2.4v5h-3V9h2.9v1.35h.05a3.3 3.3 0 0 1 3-1.6c3.1 0 3.55 2 3.55 4.6Z" fill-rule="evenodd"/></g>',
  globe: '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.1" ry="9.5"/><path d="M2.5 12h19"/>',
  work: '<rect x="2.3" y="6.7" width="19.4" height="14" rx="2.4"/><path d="M8 6V4a1.3 1.3 0 0 1 1.3-1.3h5.4A1.3 1.3 0 0 1 16 4v2M7 7v13M17 7v13"/>',
  study: '<path d="m1 9 11-5.5L23 9l-11 5.5L1 9ZM5.3 11.5V17q6.7 5.2 13.4 0v-5.5M22 10v6"/>',
  menu: '<path d="M3 5h18M3 12h18M3 19h18"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  plus: '<path d="M4.5 12h15"/><path d="M12 4.5v15"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15.5 4.5V4a1.5 1.5 0 0 0-1.5-1.5H4A1.5 1.5 0 0 0 2.5 4v10A1.5 1.5 0 0 0 4 15.5h.5"/>',
  code:'<path d="M7 6 1.5 12 7 18m10-12 5.5 6-5.5 6M14 3l-4 18"/>',
  db:'<ellipse cx="12" cy="5.7" rx="8" ry="3.4"/><path d="M4 5.7v12.6a8 3.4 0 0 0 16 0V5.7M4 12a8 3.4 0 0 0 16 0"/>',
  terminal:'<rect x="2" y="3.5" width="20" height="17" rx="2"/><path d="m6 8 4 4-4 4m7 0h4.5"/>',
  users:'<circle cx="8.5" cy="7" r="4"/><path d="M1.5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2m0-18a4 4 0 0 1 0 8m3 3.5a5 5 0 0 1 4 4.8V21"/>',
  book:'<path d="M12 6q-4-3.5-10-2v15q6-1.5 10 2 4-3.5 10-2V4q-6-1.5-10 2Zm0 0v15"/>'
};
export const icon = key => `<svg class="ico ico-${key}" aria-hidden="true" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">${paths[key]}</svg>`;
