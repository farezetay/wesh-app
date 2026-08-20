
## Produits
| Méthode | URL               | Auth |
| ------- | ----------------- | ---- |
| GET     | `/api/products`   | ❌    |
| GET     | `/api/products/1` | ❌    |
| POST    | `/api/products`   | ✅    |

## Authentification
| Méthode | URL                  | Auth |
| ------- | -------------------- | ---- |
| POST    | `/api/auth/register` | ❌    |
| POST    | `/api/auth/login`    | ❌    |
| GET     | `/api/me`            | ✅    |


## Favoris
| Méthode | URL                | Auth |
| ------- | ------------------ | ---- |
| GET     | `/api/favorites`   | ✅    |
| POST    | `/api/favorites/1` | ✅    |
| DELETE  | `/api/favorites/1` | ✅    |
| GET     | `/api/favorites/1` | ✅    |


## Exemple d'inscription
POST /api/auth/register
Content-Type: application/json
body:
{
  "first_name": "Pierre",
  "last_name": "Dupont",
  "email": "pierre@example.com",
  "password": "secret123"
}

response :
{
  "user": {
    "id": 1,
    "first_name": "Pierre",
    "last_name": "Dupont",
    "email": "pierre@example.com"
  },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}

Le frontend conserve le token, puis l'envoie pour les routes protégées :
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

Exemple :
GET /api/favorites
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

response :
[
  {
    "id": 3,
    "title": "Sneakers Urban",
    "description": "Sneakers légères pour tous les jours.",
    "price": 89.9,
    "photo": "https://images.unsplash.com/...",
    "created_at": "2026-08-19 16:30:00"
  }
]

Add product
POST /api/products
Authorization: Bearer TON_TOKEN
Content-Type: application/json

body :
{
  "title": "Nouvelle veste",
  "description": "Une jolie veste pour l'hiver",
  "price": 79.90,
  "photo": "https://example.com/veste.jpg"
}

response : 
{
  "id": 5,
  "title": "Nouvelle veste",
  "description": "Une jolie veste pour l'hiver",
  "price": 79.9,
  "photo": "https://example.com/veste.jpg",
  "created_at": "2026-08-19 16:42:10"
}


Ajouter un favori
POST /api/favorites/1 [id produit]
Authorization: Bearer TON_TOKEN
Content-Type: application/json

l'user est reconnu via le token
