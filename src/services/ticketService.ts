import { db, generateId } from '../data/store';
import { Ticket, TicketStatus } from '../types/ticket';

export const ALLOWED_STATUSES: TicketStatus[] = ['open', 'in_progress', 'resolved', 'closed'];

export function listTickets(): Ticket[] {
  return db.tickets;
}

export function getTicketById(id: string): Ticket | undefined {
  return db.tickets.find((t) => t.id === id);
}

// FIXME: typer correctement l'entrée au lieu d'utiliser any
export function createTicket(input: any): Ticket {
  const now = new Date().toISOString();
  const ticket: Ticket = {
    id: generateId(),
    title: input.title,
    description: input.description ?? '',
    status: 'open',
    assigneeId: input.assigneeId ?? null,
    createdAt: now,
    updatedAt: now,
  };
  db.tickets.push(ticket);
  return ticket;
}

export function updateTicketStatus(id: string, status: TicketStatus): Ticket | undefined {
  const ticket = getTicketById(id);
  if (!ticket) {
    return undefined;
  }
  ticket.status = status;
  ticket.updatedAt = new Date().toISOString();
  return ticket;
}
