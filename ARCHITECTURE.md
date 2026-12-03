# Architecture cible

## Frontend
PWA responsive, installable et encapsulable dans Android via Capacitor.

## Backend recommandé
- Firebase Authentication : inscription/connexion par email, vérification d'adresse, réinitialisation.
- Cloud Firestore : profils, catalogue, demandes, conversations, abonnements, transactions.
- Cloud Functions : calcul des droits, webhooks de paiement, notifications et emails.
- Firebase Storage : pièces jointes et livrables, avec règles d'accès.
- Firebase App Check : réduire les abus des clients non autorisés.

## Rôles
- `customer` : gérer uniquement son profil, ses demandes et ses conversations.
- `manager` : gérer le catalogue et traiter les demandes affectées, sans accès aux secrets ni aux données de paiement sensibles.
- `admin` : gérer les rôles, paramètres, gestionnaires et rapports nécessaires.
Les rôles doivent être attribués côté serveur via Firebase Custom Claims ou une procédure administrative sécurisée. Ne jamais se fier à un rôle envoyé par le navigateur.

## Collections proposées
- `users/{uid}` : nom, email, pays, date de création, statut.
- `serviceCatalog/{serviceId}` : titre, description, catégorie, prix indicatif, actif.
- `requests/{requestId}` : clientUid, serviceId, brief, statut, montant confirmé, dates, managerUid.
- `conversations/{conversationId}` et `messages/{messageId}` : participants et messages.
- `payments/{paymentId}` : uid, demande/abonnement, montant, devise, fournisseur, référence, statut, dates.
- `subscriptions/{uid}` : formule, statut, dates de validité, fournisseur.
- `auditLogs/{logId}` : acteur, action, cible, date, sans secrets.

## Cycle de commande
`submitted → reviewing → quote_sent → awaiting_payment → paid → in_progress → delivered → closed`
Prévoir `rejected`, `cancelled` et `refunded` selon les cas.
