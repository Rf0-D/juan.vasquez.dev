import type { projects } from './data/perfil';

export type Locale = 'es' | 'en';
export type Project = (typeof projects)[number];

export function labels(lang: Locale) {
  return (es: string, en: string) => lang === 'es' ? es : en;
}

export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const asset = (name: string) => base + 'assets/' + name;
export const page = (lang: Locale) => lang === 'es' ? base : base + 'en/';

export const sections = [
  {id:'inicio', es:'Inicio', en:'Home'},
  {id:'trayectoria', es:'Trayectoria', en:'Career'},
  {id:'proyecto', es:'Proyectos', en:'Projects'},
  {id:'habilidades', es:'Habilidades', en:'Skills'},
  {id:'contacto', es:'Contacto', en:'Contact'}
] as const;
