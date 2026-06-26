<?php
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/jwt.php';

$method = $_SERVER['REQUEST_METHOD'];

// ---------- PUBLIC: create a booking ----------
if ($method === 'POST') {
  $b = read_json();

  $required = ['service_type','preferred_date','preferred_time','full_name','phone','email'];
  foreach ($required as $k) {
    if (empty($b[$k])) fail("Missing field: $k");
  }
  if (!in_array($b['service_type'], ['in_clinic','home_visit','online'], true)) fail('Invalid service_type');
  if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $b['preferred_date'])) fail('Invalid date');
  if (!filter_var($b['email'], FILTER_VALIDATE_EMAIL)) fail('Invalid email');

  $code = strtoupper(substr(bin2hex(random_bytes(4)), 0, 8));

  $sql = "INSERT INTO appointments
    (confirmation_code, service_type, condition_name, symptoms, preferred_date, preferred_time,
     full_name, phone, email, age, gender, city, address, previous_treatment, referral_source)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)";

  $stmt = db()->prepare($sql);
  $stmt->execute([
    $code,
    $b['service_type'],
    $b['condition'] ?? $b['condition_name'] ?? null,
    $b['symptoms'] ?? null,
    $b['preferred_date'],
    $b['preferred_time'],
    trim($b['full_name']),
    trim($b['phone']),
    trim($b['email']),
    isset($b['age']) && $b['age'] !== '' ? (int)$b['age'] : null,
    $b['gender'] ?? null,
    $b['city'] ?? null,
    $b['address'] ?? null,
    !empty($b['previous_treatment']) ? 1 : 0,
    $b['referral_source'] ?? null,
  ]);

  json_response(['id' => (int)db()->lastInsertId(), 'confirmation' => $code]);
}

// ---------- ADMIN-ONLY below ----------
require_admin();

if ($method === 'GET') {
  $status = $_GET['status'] ?? null;
  $search = trim($_GET['q'] ?? '');
  $where  = [];
  $params = [];

  if ($status && in_array($status, ['pending','confirmed','cancelled','completed'], true)) {
    $where[] = 'status = ?';
    $params[] = $status;
  }
  if ($search !== '') {
    $where[] = '(full_name LIKE ? OR phone LIKE ? OR email LIKE ? OR confirmation_code LIKE ?)';
    $like = "%$search%";
    array_push($params, $like, $like, $like, $like);
  }
  $sql = 'SELECT * FROM appointments';
  if ($where) $sql .= ' WHERE ' . implode(' AND ', $where);
  $sql .= ' ORDER BY created_at DESC LIMIT 500';

  $stmt = db()->prepare($sql);
  $stmt->execute($params);
  json_response(['appointments' => $stmt->fetchAll()]);
}

if ($method === 'PATCH' || $method === 'PUT') {
  $b = read_json();
  $id = (int)($b['id'] ?? 0);
  if ($id <= 0) fail('Missing id');

  $fields = [];
  $params = [];
  if (isset($b['status'])) {
    if (!in_array($b['status'], ['pending','confirmed','cancelled','completed'], true)) fail('Invalid status');
    $fields[] = 'status = ?';
    $params[] = $b['status'];
  }
  if (array_key_exists('admin_notes', $b)) {
    $fields[] = 'admin_notes = ?';
    $params[] = $b['admin_notes'];
  }
  if (!$fields) fail('Nothing to update');

  $params[] = $id;
  $stmt = db()->prepare('UPDATE appointments SET ' . implode(', ', $fields) . ' WHERE id = ?');
  $stmt->execute($params);
  json_response(['ok' => true, 'updated' => $stmt->rowCount()]);
}

if ($method === 'DELETE') {
  $id = (int)($_GET['id'] ?? 0);
  if ($id <= 0) fail('Missing id');
  $stmt = db()->prepare('DELETE FROM appointments WHERE id = ?');
  $stmt->execute([$id]);
  json_response(['ok' => true]);
}

fail('Method not allowed', 405);
