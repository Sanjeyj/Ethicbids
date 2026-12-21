/**
 * EthicsBids Technologies — Sessions & Events Data Store
 * Shared between index.html (public view) and admin.html (management portal).
 * Uses localStorage with built-in default sessions as fallback.
 */

'use strict';

window.ETHICBIDS_SESSIONS_KEY = 'ethicbids_sessions_v1';

window.DEFAULT_SESSIONS = [
  {
    id: 'sess-1',
    title: 'Cybersecurity & Ethical Hacking Hands-On Workshop',
    category: 'Workshop',
    date: '2026-09-18',
    location: 'Chennai Institute of Technology',
    attendees: '180+ Students',
    description: 'An intensive full-day practical workshop covering network reconnaissance, OWASP Top 10 web vulnerabilities, penetration testing methodologies, and defensive security hardening.',
    posters: ['images/research-poster.jpg'],
    photos: []
  },
  {
    id: 'sess-2',
    title: 'AI, Machine Learning & LLM Engineering Bootcamp',
    category: 'Bootcamp',
    date: '2026-08-24',
    location: 'EthicsBids Innovation Lab',
    attendees: '120+ Developers',
    description: 'Deep-dive technical bootcamp on building production-ready AI applications, prompt engineering, retrieval-augmented generation (RAG), and ethical AI deployment.',
    posters: [],
    photos: []
  },
  {
    id: 'sess-3',
    title: 'Research Paper Writing & IEEE Publication Seminar',
    category: 'Seminar',
    date: '2026-07-12',
    location: 'Anna University — Regional Campus',
    attendees: '240+ Scholars',
    description: 'Interactive seminar guiding final-year students and PhD scholars from problem formulation and literature review to Scopus, IEEE, and Springer journal publication.',
    posters: [],
    photos: []
  }
];

window.EthicBidsSessions = {
  getAll() {
    try {
      const raw = localStorage.getItem(window.ETHICBIDS_SESSIONS_KEY);
      if (!raw) return [...window.DEFAULT_SESSIONS];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [...window.DEFAULT_SESSIONS];
    } catch (e) {
      console.warn('Failed to load sessions from localStorage:', e);
      return [...window.DEFAULT_SESSIONS];
    }
  },
  saveAll(sessions) {
    localStorage.setItem(window.ETHICBIDS_SESSIONS_KEY, JSON.stringify(sessions));
  },
  reset() {
    localStorage.removeItem(window.ETHICBIDS_SESSIONS_KEY);
    return [...window.DEFAULT_SESSIONS];
  }
};
