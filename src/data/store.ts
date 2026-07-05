import { Ticket } from '../types/ticket';

// TODO: remplacer ce store en mémoire par une vraie base de données
let seq = 1;

export function generateId(): string {
  return `TCK-${seq++}`;
}

function daysAgo(n: number): string {
  return new Date(Date.now() - n * 24 * 60 * 60 * 1000).toISOString();
}

function buildSeed(): Ticket[] {
  const make = (
    title: string,
    description: string,
    status: Ticket['status'],
    assigneeId: number | null,
    createdDaysAgo: number,
    updatedDaysAgo?: number
  ): Ticket => ({
    id: generateId(),
    title,
    description,
    status,
    assigneeId,
    createdAt: daysAgo(createdDaysAgo),
    updatedAt: daysAgo(updatedDaysAgo ?? createdDaysAgo),
  });

  return [
    make('Erreur 500 sur la page de connexion', 'Les utilisateurs SSO ne peuvent plus se connecter depuis la mise en production de vendredi.', 'open', 1, 30),
    make("L'export CSV ignore les filtres actifs", "L'export renvoie toujours la totalité des lignes, quels que soient les filtres appliqués.", 'open', null, 21),
    make('Ajouter un champ de recherche sur la liste des clients', 'Demande du support : pouvoir chercher par nom ou par email.', 'open', 3, 12),
    make('Le logo est flou sur écran Retina', 'Fournir une version 2x du logo dans le header.', 'open', null, 2),
    make('Lenteur sur le tableau de bord', 'Le dashboard met plus de 8 secondes à charger pour les comptes avec beaucoup de données.', 'in_progress', 2, 9, 1),
    make('Migration du serveur SMTP', "Basculer l'envoi d'emails vers le nouveau serveur avant la fin du mois.", 'in_progress', 4, 5, 2),
    make('Corriger le fuseau horaire des notifications', 'Les notifications affichent une heure décalée de 2 heures.', 'resolved', 2, 15, 6),
    make('Mettre à jour les mentions légales', 'Nouvelle adresse du siège à répercuter dans le footer.', 'resolved', 5, 7, 4),
    make('Bouton « Enregistrer » inactif sur Safari', 'Le formulaire de profil ne se soumet pas sur Safari 17.', 'resolved', 1, 3, 1),
    make("Renouvellement du certificat de l'ancien domaine", 'Certificat expiré, domaine décommissionné depuis.', 'closed', null, 40, 35),
  ];
}

export const db = {
  tickets: buildSeed(),
};

export function resetStore(): void {
  seq = 1;
  db.tickets = buildSeed();
}
