<?php
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/jwt.php';

$method = $_SERVER['REQUEST_METHOD'];

// ---------- PUBLIC: list available slots (optionally by date / service) ----------
if ($method === 'GET') {
  $from   = $_GET['from'] ?? date('Y-m-d');
  $to     = $_GET['to']   ?? date('Y-m-d', strtotime('+30 days'));
  $svc    = $_GET['service_type'] ?? null;

  $sql = 'SELECT * FROM availability_slots WHERE slot_date BETWEEN ? AND ?';
  $params = [$from, $to];
  if ($svc && in_array($svc, ['in_clinic','home_visit','online','any'], true)) {
    $sql .= ' AND (service_type = ? OR service_type = "any")';
    $params[] = $svc;
  }
  $sql .= ' ORDER BY slot_date, slot_time';

  $stmt = db()->prepare($sql);
  $stmt->execute($params);
  json_response(['slots' => $stmt->fetchAll()]);
}

// ---------- ADMIN-ONLY below ----------
require_admin();

if ($method === 'POST') {
  $b = read_json();
  if (empty($b['slot_date']) || empty($b['slot_time'])) fail('slot_date and slot_time required');
  $svc = $b['service_type'] ?? 'any';
  $cap = (int)($b['capacity'] ?? 1);
  $avail = !empty($b['is_available']) ? 1 : (isset($b['is_available']) ? 0 : 1);

  $stmt = db()->prepare('INSERT INTO availability_slots (slot_date, slot_time, service_type, capacity, is_available)
                         VALUES (?,?,?,?,?)
                         ON DUPLICATE KEY UPDATE capacity = VALUES(capacity), is_available = VALUES(is_available)');
  $stmt->execute([$b['slot_date'], $b['slot_time'], $svc, $cap, $avail]);
  json_response(['ok' => true, 'id' => (int)db()->lastInsertId()]);
}

if ($method === 'PATCH' || $method === 'PUT') {
  $b = read_json();
  $id = (int)($b['id'] ?? 0);
  if ($id <= 0) fail('Missing id');
  $fields = []; $params = [];
  foreach (['capacity','is_available'] as $k) {
    if (array_key_exists($k, $b)) { $fields[] = "$k = ?"; $params[] = (int)$b[$k]; }
  }
  if (!$fields) fail('Nothing to update');
  $params[] = $id;
  $stmt = db()->prepare('UPDATE availability_slots SET ' . implode(', ', $fields) . ' WHERE id = ?');
  $stmt->execute($params);
  json_response(['ok' => true]);
}

if ($method === 'DELETE') {
  $id = (int)($_GET['id'] ?? 0);
  if ($id <= 0) fail('Missing id');
  $stmt = db()->prepare('DELETE FROM availability_slots WHERE id = ?');
  $stmt->execute([$id]);
  json_response(['ok' => true]);
}

fail('Method not allowed', 405);
