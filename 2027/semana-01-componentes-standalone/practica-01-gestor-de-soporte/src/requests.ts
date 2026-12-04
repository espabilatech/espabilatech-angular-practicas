export type Status = 'open' | 'in_progress' | 'resolved';
export type Filter = 'all' | Status;

export interface SupportRequest {
  readonly id: number;
  readonly subject: string;
  readonly status: Status;
  readonly priority: 'alta' | 'media' | 'baja';
}

export const REQUESTS: readonly SupportRequest[] = [
  { id: 1, subject: 'Error de conexión', status: 'open', priority: 'alta' },
  { id: 2, subject: 'Actualización de software', status: 'open', priority: 'media' },
  { id: 3, subject: 'Configuración de red', status: 'in_progress', priority: 'alta' },
  { id: 4, subject: 'Cierre de cuenta', status: 'resolved', priority: 'baja' },
];

export const STATUS_LABELS: Record<Status, string> = {
  open: 'Abierto',
  in_progress: 'En progreso',
  resolved: 'Resuelto',
};
