/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

export interface CaseAction {
  titulo: string;
  descripcion: string;
  imagenPlaceholder: string;
}

export interface Project {
  id: number | string;
  titulo: string;
  categoria: string;
  contexto: string;
  objetivo: string;
  estrategia: string[];
  acciones: CaseAction[];
  resultados: string[];
  imagenPrincipal: string; // Mantenemos esto para la Grid principal
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum Section {
  HERO = 'hero',
  PORTFOLIO = 'portfolio',
  CONTACT = 'contact',
}