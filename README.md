# Portfolio

The project is split into two folders:

- `frontend/` — React, Vite, and the portfolio UI.
- `backend/` — PHP contact form API and SMTP email delivery.

## Start the frontend

In one terminal:

```powershell
Set-Location frontend
npm.cmd install
npm.cmd run dev
```

## Start the PHP backend

In a second terminal:

```powershell
Set-Location backend
composer install
Copy-Item .env.example .env
php -S 127.0.0.1:8000 -t public
```

Set the SMTP values in `backend/.env` before sending contact messages. For Gmail, use an app password for `SMTP_PASSWORD`. The frontend proxies `/api` requests to the PHP server while running in Vite.
