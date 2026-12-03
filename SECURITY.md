# Sécurité et confidentialité — exigences avant production

1. Authentification réelle par Firebase Authentication avec vérification email.
2. Contrôle d'accès côté serveur et règles Firestore strictes par UID et rôle.
3. Les clients ne lisent jamais les profils, commandes ou messages d'autres clients.
4. Les gestionnaires ne voient que les dossiers nécessaires à leur travail.
5. Les changements de rôle sont réservés à une procédure admin sécurisée.
6. Ne jamais stocker de mot de passe, clé API, secret de paiement ou clé privée dans le frontend.
7. Les paiements sont confirmés par webhook serveur signé, jamais par un simple retour navigateur.
8. Les emails sont envoyés via une fonction backend et un fournisseur transactionnel.
9. Journaliser les actions administratives sensibles et limiter les tentatives abusives.
10. Chiffrer les transferts HTTPS, minimiser les données collectées, définir durée de conservation et procédure de suppression.
11. Préparer politique de confidentialité, conditions d'utilisation, politique de remboursement et consentement marketing.
12. Faire auditer les règles et tester les accès avec plusieurs comptes avant publication.

Le prototype livré n'implémente pas ces protections backend.
