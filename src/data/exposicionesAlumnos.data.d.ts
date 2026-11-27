import type { Block } from './clases/types';

export interface ExposicionSeccion {
  heading: string;
  /** Integrante que presentó la parte (etiqueta de la transcripción) o "Docente". */
  expone?: string;
  blocks: Block[];
}

export interface ExposicionRelacionada {
  label: string;
  to: string;
}

/** Resumen de una exposición hecha por estudiantes, a partir de la transcripción de la sesión. */
export interface ExposicionAlumno {
  slug: string;
  /** Texto del menú lateral y su subtítulo. */
  menuLabel: string;
  menuMeta: string;
  title: string;
  date: string;
  equipo: string;
  idea: string;
  keyTerms: string[];
  sections: ExposicionSeccion[];
  relacionadas: ExposicionRelacionada[];
}
