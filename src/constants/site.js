export const SITE = {
  name: import.meta.env.VITE_SITE_NAME || 'IT Universe',
  tagline: import.meta.env.VITE_SITE_TAGLINE || 'Education is our Foundation',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'contact@it-universe.mg',
  phone: import.meta.env.VITE_CONTACT_PHONE || '+261 34 00 000 00',
  address: import.meta.env.VITE_CONTACT_ADDRESS || 'Antananarivo, Madagascar',
  university: import.meta.env.VITE_UNIVERSITY_NAME || 'IT University',
  college: import.meta.env.VITE_COLLEGE_NAME || 'IT College',
  description:
    "En uniformisant les différentes sections, l'établissement renforce la cohésion sociale et l'esprit d'appartenance, tout en garantissant que chaque club partage les mêmes valeurs fondamentales de l'institution.",
  socialLinks: {
    facebook: 'https://facebook.com/it-universe',
    instagram: 'https://instagram.com/it-universe',
    linkedin: 'https://linkedin.com/company/it-universe',
  },
};

export const NAV_LINKS = [
  { label: 'Accueil', href: '#hero' },
  { label: 'Clubs', href: '#clubs' },
  { label: 'À propos', href: '#about' },
  { label: 'Contact', href: '#footer' },
];

export const CONCEPT_CARDS = [
  {
    icon: '🪐',
    title: 'Chaque club est une planète',
    text: "Chaque section gravite autour de l'IT-Universe, formant un système solaire étudiant unique et cohérent.",
  },
  {
    icon: '🏛️',
    title: 'Deux établissements, une vision',
    text: 'IT University et IT College réunis sous une même bannière éducative et culturelle.',
  },
  {
    icon: '💡',
    title: 'Valeurs et esprit communs',
    text: 'Une culture partagée, des objectifs alignés pour chaque étudiant et chaque club.',
  },
];

export const OBJECTIVES = [
  {
    number: '01',
    title: 'Réunir tous les étudiants',
    text: 'Créer un pont entre IT University et IT College autour de passions communes.',
  },
  {
    number: '02',
    title: 'Uniformiser les clubs',
    text: 'Harmoniser la structure, la charte visuelle et les valeurs de chaque section.',
  },
  {
    number: '03',
    title: "L'esprit d'appartenance",
    text: 'La fierté de la "Marque" IT — une identité partagée forte et reconnaissable.',
  },
  {
    number: '04',
    title: 'Valeurs communes',
    text: 'Excellence, créativité, solidarité — un esprit partagé dans chaque planète-club.',
  },
];