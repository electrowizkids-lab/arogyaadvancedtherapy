<?php
// ============================================================
// CONFIG — fill in Hostinger MySQL credentials and a JWT secret
// ============================================================

// --- MySQL (from Hostinger → Databases) ---
define('DB_HOST', 'localhost');          // or the Hostinger-provided host/IP
define('DB_NAME', 'YOUR_DB_NAME');
define('DB_USER', 'YOUR_DB_USER');
define('DB_PASS', 'YOUR_DB_PASSWORD');
define('DB_CHARSET', 'utf8mb4');

// --- JWT (any long random string, keep secret) ---
define('JWT_SECRET', 'CHANGE_ME_TO_A_LONG_RANDOM_STRING_AT_LEAST_32_CHARS');
define('JWT_TTL_SECONDS', 60 * 60 * 8); // 8 hours

// --- CORS: list every origin that calls this API ---
$ALLOWED_ORIGINS = [
  'http://localhost:8080',
  'http://localhost:5173',
  'https://aarogyaclinic.in',
  'https://www.aarogyaclinic.in',
  // add your Lovable preview/published URLs:
  // 'https://your-project.lovable.app',
];

// ---------- CORS handler (do not edit unless you know why) ----------
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $ALLOWED_ORIGINS, true)) {
  header("Access-Control-Allow-Origin: $origin");
  header('Vary: Origin');
  header('Access-Control-Allow-Credentials: true');
}
header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Max-Age: 86400');
header('Content-Type: application/json; charset=utf-8');

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
  http_response_code(204);
  exit;
}
