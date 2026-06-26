# Aarogya Clinic — PHP REST API for Hostinger MySQL

This folder contains the backend that talks to your Hostinger MySQL database.
Upload it to your Hostinger account once and the React frontend will call it.

---

## 1. Upload to Hostinger

1. Open **hPanel → File Manager → `public_html`**.
2. Create a folder named **`api`**.
3. Upload **every file in this `php-api/` folder** into `public_html/api/`.

After upload your file tree should look like:

```
public_html/
└── api/
    ├── .htaccess
    ├── admin-login.php
    ├── appointments.php
    ├── config.php
    ├── db.php
    ├── jwt.php
    ├── schema.sql
    └── slots.php
```

Your API base URL will be:
```
https://YOUR_DOMAIN/api
```

---

## 2. Create the database

1. **hPanel → Databases → MySQL Databases** → create a database + user, note the
   `host`, `database`, `user`, `password`.
2. **hPanel → Databases → phpMyAdmin** → open the new database → **Import** →
   upload `schema.sql`. This creates the three tables and a default admin.

Default admin credentials (**change immediately after first login**):
- username: `admin`
- password: `Admin@123`

> If `Admin@123` doesn't work (PHP version differences in bcrypt), run this in
> phpMyAdmin's SQL tab after the import — it sets the password to `Admin@123`
> using the *actual* hash your PHP generates:
> ```sql
> -- run /api/admin-login.php once with username=admin to fail-fast, then:
> UPDATE admin_users SET password_hash = '<paste hash from PHP password_hash()>' WHERE username = 'admin';
> ```

---

## 3. Configure `config.php`

Edit `public_html/api/config.php` and fill in:

```php
define('DB_HOST', 'localhost');            // or Hostinger-provided host
define('DB_NAME', 'u123456789_aarogya');   // your DB name
define('DB_USER', 'u123456789_admin');     // your DB user
define('DB_PASS', 'your-strong-password'); // your DB password
define('JWT_SECRET', '<paste 40+ random chars here>');
```

Also add your live + preview frontend origins to `$ALLOWED_ORIGINS`.

---

## 4. Point the frontend at the API

In Lovable, set the environment variable:

```
VITE_HOSTINGER_API_URL = https://YOUR_DOMAIN/api
```

That's it — the booking form will POST to `/api/appointments.php`, the admin
dashboard at `/admin` will use `/api/admin-login.php`, `/api/appointments.php`,
and `/api/slots.php`.

---

## 5. Endpoints

| Method | Path                  | Auth   | Purpose                          |
|--------|-----------------------|--------|----------------------------------|
| POST   | `/admin-login.php`    | none   | Returns JWT for admin            |
| POST   | `/appointments.php`   | none   | Create a booking (public form)   |
| GET    | `/appointments.php`   | admin  | List bookings (`?status=`, `?q=`)|
| PATCH  | `/appointments.php`   | admin  | Update `status` / `admin_notes`  |
| DELETE | `/appointments.php?id=`| admin | Delete a booking                 |
| GET    | `/slots.php`          | none   | Public availability              |
| POST   | `/slots.php`          | admin  | Create / upsert a slot           |
| PATCH  | `/slots.php`          | admin  | Update capacity / availability   |
| DELETE | `/slots.php?id=`      | admin  | Delete a slot                    |

Admin endpoints require header: `Authorization: Bearer <jwt>`.
