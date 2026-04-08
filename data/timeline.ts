export interface TimelineEntry {
  role: string
  company: string
  location: string
  period: string
  current?: boolean
  bullets: string[]
}

export const experience: TimelineEntry[] = [
  {
    role: 'Business Operations Intern',
    company: 'Njoum Alrahma Cargo and Storage Services',
    location: 'UAE',
    period: 'Jan 2026 – Present',
    current: true,
    bullets: [
      'Supported end-to-end coordination of 9 international air cargo shipments totalling 15,000 kg and AED 290,000 in revenue across 6 African countries.',
      'Contributed to the development and deployment of a shipment management and tracking dashboard (Python, JavaScript, HTML) actively used in-house, featuring end-to-end workflow replication to guide operations staff through all stages of the cargo process.',
      'Assisted in developing a client-facing landing page and participated in direct client interactions, supporting business development and onboarding.',
      'Assisted in applying a data-driven approach to tracking key operational metrics, identifying trends and informing decisions to improve company performance.',
    ],
  },
  {
    role: 'Solid Mechanics Tutor',
    company: 'University of Cape Town',
    location: 'South Africa',
    period: 'Feb 2025 – Jun 2025',
    bullets: [
      'Delivered structured problem-solving guidance in static equilibrium and stress analysis, improving student outcomes.',
    ],
  },
  {
    role: 'Engineering Intern',
    company: 'One Eighty Materials Engineering Solutions',
    location: 'South Africa',
    period: 'Nov 2024 – Jan 2025',
    bullets: [
      'Performed Charpy impact, Vickers hardness, tensile, and spectrometric testing; prepared technical drawings to engineering standards.',
      'Designed housing and selected components for an automated polishing machine; improved Arduino code and wiring for a wear tester system.',
    ],
  },
]
