import { ReportData } from './types';

export const AGENCIES = [
  "Escudo Urbano C5",
  "Instituto Jalisciense de Ciencias Forenses", // IJCF
  "Secretaría de Seguridad",
  "Vicefiscalía en Personas Desaparecidas"
];

export const MONTHS = [
  "Julio 2025",
  "Agosto 2025",
  "Septiembre 2025",
  "Octubre 2025",
  "Noviembre 2025"
];

// Data transcribed directly from the mind map image
export const DASHBOARD_DATA: ReportData[] = [
  // Julio 2025
  { id: 'jul-c5', month: 'Julio 2025', agency: 'Escudo Urbano C5', cut1: 'Completada', cut2: 'Completada' },
  { id: 'jul-vice', month: 'Julio 2025', agency: 'Vicefiscalía en Personas Desaparecidas', cut1: 'Completada', cut2: 'Completada' },
  { id: 'jul-ijcf', month: 'Julio 2025', agency: 'Instituto Jalisciense de Ciencias Forenses', cut1: 'No reportada', cut2: 'No reportada' },
  { id: 'jul-ss', month: 'Julio 2025', agency: 'Secretaría de Seguridad', cut1: 'No reportada', cut2: 'No reportada' },

  // Agosto 2025
  { id: 'aug-c5', month: 'Agosto 2025', agency: 'Escudo Urbano C5', cut1: 'Completada', cut2: 'Completada' },
  { id: 'aug-vice', month: 'Agosto 2025', agency: 'Vicefiscalía en Personas Desaparecidas', cut1: 'Completada', cut2: 'Completada' },
  { id: 'aug-ijcf', month: 'Agosto 2025', agency: 'Instituto Jalisciense de Ciencias Forenses', cut1: 'No reportada', cut2: 'Completada' },
  { id: 'aug-ss', month: 'Agosto 2025', agency: 'Secretaría de Seguridad', cut1: 'Completada', cut2: 'No reportada' },

  // Septiembre 2025
  { id: 'sep-c5', month: 'Septiembre 2025', agency: 'Escudo Urbano C5', cut1: 'Completada', cut2: 'Completada' },
  { id: 'sep-vice', month: 'Septiembre 2025', agency: 'Vicefiscalía en Personas Desaparecidas', cut1: 'Completada', cut2: 'Completada' },
  { id: 'sep-ijcf', month: 'Septiembre 2025', agency: 'Instituto Jalisciense de Ciencias Forenses', cut1: 'No reportada', cut2: 'No reportada' },
  { id: 'sep-ss', month: 'Septiembre 2025', agency: 'Secretaría de Seguridad', cut1: 'No reportada', cut2: 'Completada' },

  // Octubre 2025
  { id: 'oct-c5', month: 'Octubre 2025', agency: 'Escudo Urbano C5', cut1: 'No reportada', cut2: 'Completada' },
  { id: 'oct-vice', month: 'Octubre 2025', agency: 'Vicefiscalía en Personas Desaparecidas', cut1: 'Completada', cut2: 'Completada' },
  { id: 'oct-ijcf', month: 'Octubre 2025', agency: 'Instituto Jalisciense de Ciencias Forenses', cut1: 'No reportada', cut2: 'No reportada' },
  { id: 'oct-ss', month: 'Octubre 2025', agency: 'Secretaría de Seguridad', cut1: 'No reportada', cut2: 'Completada' },

  // Noviembre 2025
  { id: 'nov-c5', month: 'Noviembre 2025', agency: 'Escudo Urbano C5', cut1: 'Completada', cut2: 'Completada' },
  { id: 'nov-vice', month: 'Noviembre 2025', agency: 'Vicefiscalía en Personas Desaparecidas', cut1: 'Completada', cut2: 'Completada' },
  { id: 'nov-ijcf', month: 'Noviembre 2025', agency: 'Instituto Jalisciense de Ciencias Forenses', cut1: 'No reportada', cut2: 'No reportada' },
  { id: 'nov-ss', month: 'Noviembre 2025', agency: 'Secretaría de Seguridad', cut1: 'No reportada', cut2: 'Completada' },
];
