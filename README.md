# Campus QA Portal

Campus QA 的官网 + 演示中心 + 用户社区 + 管理后台一体化项目。

## Project Structure
- `web`: Next.js 前端（前台 + 后台）
- `server`: Spring Boot 后端 API
- `docs`: 架构、需求、SQL、接口文档

## Run Backend
```bash
cd server
mvn spring-boot:run
```

Default mode uses in-memory H2 database (no extra install required, data resets on restart).
To run with MySQL (manual):
```bash
set SPRING_PROFILES_ACTIVE=mysql
mvn spring-boot:run
```

To run with MySQL (one-click script, uses `C:\Program Files\MySQL\MySQL Server 8.0\bin`):
```bash
cd /d E:\Campus QA
start-backend-mysql.bat
```

Environment variables:
- `DB_URL`
- `DB_USER`
- `DB_PASSWORD`
- `DB_DRIVER`
- `JPA_DIALECT`
- `JWT_SECRET`
- `CORS_ALLOWED_ORIGINS`
- `SEED_ADMIN_PASSWORD` (recommended)

## Run Frontend
```bash
cd web
npm install
npm run dev
```

Environment variables:
- `NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api`

## Code Checks
- Frontend: `npm run lint`, `npm run build`
- Backend: `mvn -DskipTests compile`

## Seed Accounts
- Admin username: `admin`
- Admin password:
  - If `SEED_ADMIN_PASSWORD` is set, it uses that value
  - If not set, a random password is generated at startup and written to `server/generated-admin-password.txt`
- User: `student / Student@1234`

## Docs
- [1-11完整制作方案](E:/Campus QA/docs/01-11完整制作方案.md)
- [数据库 SQL](E:/Campus QA/docs/database_schema.sql)
- [接口清单](E:/Campus QA/docs/api-contract.md)
