Lance le serveur :

```bash
node index.js
```

## Identifiants de test

- Email : agriculteur@test.com
- Mot de passe : 123456

*Vous pouvez aussi créer votre propre compte via l'endpoint `/auth/register` ou le formulaire d'inscription du frontend.*

## Endpoints API

### Authentification
- `POST /auth/register` — créer un compte
- `POST /auth/login` — se connecter (retourne un JWT)

### Parcelles (protégé — JWT requis)
- `GET /parcelles` — liste des parcelles de l'utilisateur connecté
- `GET /parcelles/:id` — détail d'une parcelle
- `POST /parcelles` — créer une parcelle
- `PUT /parcelles/:id` — modifier une parcelle
- `DELETE /parcelles/:id` — supprimer une parcelle

### Météo (protégé — JWT requis)
- `GET /weather/:wilaya` — prévisions météo pour une wilaya algérienne

### Recommandation IA (protégé — JWT requis)
- `POST /ai/recommandation` — génère une recommandation agricole en 3 langues (arabe, français, anglais) basée sur la culture, les caractéristiques de la parcelle (serre, ombrage, irrigation) et la météo

## Modèle de données

**Parcelle** : nom, wilaya, culture, surface, sousSerre, arbresOmbrage, irrigation

## Frontend associé

Ce backend est consommé par le frontend React disponible ici :
[agri-dashboard-frontend](https://github.com/Dev4women/agri-dashboard-frontend)