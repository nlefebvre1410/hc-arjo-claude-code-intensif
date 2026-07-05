import { Router, Request, Response } from 'express';
import {
  ALLOWED_STATUSES,
  createTicket,
  getTicketById,
  listTickets,
  updateTicketStatus,
} from '../services/ticketService';
import { TicketStatus } from '../types/ticket';

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  // TODO: pagination (page, limit) — pour l'instant tout est renvoyé d'un bloc
  const tickets = listTickets();
  res.json({ data: tickets, error: null, meta: { total: tickets.length } });
});

router.get('/:id', (req: Request, res: Response) => {
  const ticket = getTicketById(req.params.id);
  if (!ticket) {
    res.status(404).json({ data: null, error: 'Ticket introuvable', meta: null });
    return;
  }
  res.json({ data: ticket, error: null, meta: null });
});

router.post('/', (req: Request, res: Response) => {
  // FIXME: aucune validation des entrées — n'importe quel body passe
  const payload: any = req.body;
  const ticket = createTicket(payload);
  res.status(201).json({ data: ticket, error: null, meta: null });
});

router.patch('/:id/status', (req: Request, res: Response) => {
  const { status } = req.body as { status?: string };
  if (!status || !ALLOWED_STATUSES.includes(status as TicketStatus)) {
    res.status(400).json({
      data: null,
      error: `Statut invalide. Valeurs possibles : ${ALLOWED_STATUSES.join(', ')}`,
      meta: null,
    });
    return;
  }
  const ticket = updateTicketStatus(req.params.id, status as TicketStatus);
  if (!ticket) {
    res.status(404).json({ data: null, error: 'Ticket introuvable', meta: null });
    return;
  }
  res.json({ data: ticket, error: null, meta: null });
});

export default router;
