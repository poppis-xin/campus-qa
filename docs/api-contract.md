# Campus QA API Contract

Base URL: `http://localhost:8080/api`

## Public APIs
- `POST /auth/register`
- `POST /auth/login`
- `GET /site/home`
- `GET /site/about`
- `GET /videos`
- `GET /videos/featured`
- `GET /community/posts`
- `GET /community/posts/{id}`

## User APIs (Bearer Token)
- `POST /community/posts`
- `POST /community/posts/{id}/comments`
- `GET /me/profile`
- `GET /me/posts`
- `GET /me/favorites`

## Admin APIs
- `POST /admin/login`
- `GET /admin/dashboard`
- `GET /admin/videos`
- `POST /admin/videos`
- `PUT /admin/videos/{id}`
- `DELETE /admin/videos/{id}`
- `PUT /admin/videos/{id}/feature`
- `GET /admin/posts?status=PENDING`
- `GET /admin/comments?status=VISIBLE`
- `PUT /admin/posts/{id}/status`
- `PUT /admin/posts/{id}/pin`
- `DELETE /admin/comments/{id}`
- `GET /admin/settings`
- `PUT /admin/settings`

## Built-in Seed Accounts
- Admin: `admin / Admin@123`
- User: `student / Student@123`
