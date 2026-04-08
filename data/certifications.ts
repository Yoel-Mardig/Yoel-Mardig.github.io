export interface Certification {
  name: string
  issuedBy: string
  year: string
  inProgress?: boolean
}

export interface Society {
  name: string
}

export const certifications: Certification[] = [
  {
    name: 'IBM Data Analyst Professional Certificate',
    issuedBy: 'IBM / Coursera',
    year: '2026–Present',
    inProgress: true,
  },
  {
    name: 'Python 3 Programming',
    issuedBy: 'Codecademy',
    year: '2024',
  },
  {
    name: 'Workshop Training — Machining & Electronics',
    issuedBy: 'Cape Peninsula University of Technology',
    year: '2023',
  },
]

export const societies: Society[] = [
  { name: "Dean's Merit List" },
  { name: 'Golden Key International Honour Society' },
  { name: 'SAIMechE UCT Student Chapter' },
  { name: 'Engineers for the Future UCT Society' },
]
