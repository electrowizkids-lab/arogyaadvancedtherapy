<?php
// ============================================================
// confirm-appointment.php
// POST endpoint: confirms the selected slot and creates an
// appointment record in MySQL (Hostinger).
//
// Upload to:  public_html/api/confirm-appointment.php
// Frontend calls:  POST {API_BASE}/confirm-appointment.php
//
// Expected JSON body (all fields optional unless marked *):
// {
//   "slot_id":        123,            // * id from appointment_slots
//   "full_name":      "Jane Doe",     // *
//   "phone":          "+91…",         // *
//   "email":          "jane@x.com",   // *
//   "service_type":   "in_clinic",    // in_clinic | home_visit | online
//   "condition":      "Knee pain",
//   "symptoms":       "…",
//   "age":            34,
//   "gender":         "female",       // male | female | other
//   "city":           "Delhi",
//   "address":        "…",
//   "previous_treatment": true,
//   "referral_source": "Google"
// }
//
// Returns:
//   200 { success:true, id, confirmation, slot_time }
//   4xx { success:false, message }
// ============================================================

// ---------- CORS ----------
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["success" => false, "message" => "Method not allowed"]);
    exit;
}

// ---------- DB CONFIG (edit on Hostinger) ----------
$DB_HOST = "localhost";       // or the Hostinger remote IP if connecting externally
$DB_NAME = "u000000000_aarogya";
$DB_USER = "u000000000_admin";
$DB_PASS = "CHANGE_ME";

// ---------- Read & validate input ----------
$raw  = file_get_contents("php://input");
$body = json_decode($raw, true);
if (!is_array($body)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Invalid JSON body"]);
    exit;
}

$slot_id    = isset($body['slot_id']) ? (int)$body['slot_id'] : 0;
$full_name  = trim((string)($body['full_name'] ?? ''));
$phone      = trim((string)($body['phone'] ?? ''));
$email      = trim((string)($body['email'] ?? ''));

if ($slot_id <= 0 || $full_name === '' || $phone === '' || $email === '') {
    http_response_code(422);
    echo json_encode([
        "success" => false,
        "message" => "Required: slot_id, full_name, phone, email"
    ]);
    exit;
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(["success" => false, "message" => "Invalid email"]);
    exit;
}

$service_type       = in_array(($body['service_type'] ?? ''), ['in_clinic','home_visit','online'], true) ? $body['service_type'] : 'in_clinic';
$condition_name     = isset($body['condition']) ? substr(trim((string)$body['condition']), 0, 200) : null;
$symptoms           = isset($body['symptoms']) ? (string)$body['symptoms'] : null;
$age                = isset($body['age']) && $body['age'] !== '' ? (int)$body['age'] : null;
$gender             = in_array(($body['gender'] ?? ''), ['male','female','other'], true) ? $body['gender'] : null;
$city               = isset($body['city']) ? substr(trim((string)$body['city']), 0, 120) : null;
$address            = isset($body['address']) ? (string)$body['address'] : null;
$previous_treatment = !empty($body['previous_treatment']) ? 1 : 0;
$referral_source    = isset($body['referral_source']) ? substr(trim((string)$body['referral_source']), 0, 120) : null;

// ---------- Connect ----------
try {
    $pdo = new PDO(
        "mysql:host=$DB_HOST;dbname=$DB_NAME;charset=utf8mb4",
        $DB_USER, $DB_PASS,
        [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ]
    );
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Database connection failed"]);
    exit;
}

// ---------- Transaction: lock slot, insert appointment, mark unavailable ----------
try {
    $pdo->beginTransaction();

    // Lock the slot row and confirm it is still available
    $stmt = $pdo->prepare(
        "SELECT id, slot_time, is_available
           FROM appointment_slots
          WHERE id = :id
          FOR UPDATE"
    );
    $stmt->execute([':id' => $slot_id]);
    $slot = $stmt->fetch();

    if (!$slot) {
        $pdo->rollBack();
        http_response_code(404);
        echo json_encode(["success" => false, "message" => "Selected slot does not exist"]);
        exit;
    }
    if ((int)$slot['is_available'] !== 1) {
        $pdo->rollBack();
        http_response_code(409);
        echo json_encode(["success" => false, "message" => "Slot is no longer available"]);
        exit;
    }

    // Derive preferred_date / preferred_time from slot_time (DATETIME)
    $ts            = strtotime($slot['slot_time']);
    $preferred_date = date('Y-m-d', $ts);
    $preferred_time = date('h:i A', $ts);

    // Unique confirmation code (e.g. AC-7F3A9K)
    $confirmation = 'AC-' . strtoupper(bin2hex(random_bytes(3)));

    $insert = $pdo->prepare(
        "INSERT INTO appointments
            (confirmation_code, service_type, condition_name, symptoms,
             preferred_date, preferred_time, slot_id,
             full_name, phone, email, age, gender, city, address,
             previous_treatment, referral_source, status, created_at)
         VALUES
            (:code, :service_type, :condition_name, :symptoms,
             :preferred_date, :preferred_time, :slot_id,
             :full_name, :phone, :email, :age, :gender, :city, :address,
             :previous_treatment, :referral_source, 'confirmed', NOW())"
    );

    $insert->execute([
        ':code'               => $confirmation,
        ':service_type'       => $service_type,
        ':condition_name'     => $condition_name,
        ':symptoms'           => $symptoms,
        ':preferred_date'     => $preferred_date,
        ':preferred_time'     => $preferred_time,
        ':slot_id'            => $slot_id,
        ':full_name'          => $full_name,
        ':phone'              => $phone,
        ':email'              => $email,
        ':age'                => $age,
        ':gender'             => $gender,
        ':city'               => $city,
        ':address'            => $address,
        ':previous_treatment' => $previous_treatment,
        ':referral_source'    => $referral_source,
    ]);

    $appointment_id = (int)$pdo->lastInsertId();

    // Mark slot as unavailable so it disappears from get-slots.php
    $upd = $pdo->prepare("UPDATE appointment_slots SET is_available = 0 WHERE id = :id");
    $upd->execute([':id' => $slot_id]);

    $pdo->commit();

    echo json_encode([
        "success"      => true,
        "id"           => $appointment_id,
        "confirmation" => $confirmation,
        "slot_time"    => $slot['slot_time'],
    ]);
} catch (PDOException $e) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    http_response_code(500);
    // For debugging on Hostinger, temporarily replace the generic message with $e->getMessage()
    echo json_encode(["success" => false, "message" => "Could not create appointment"]);
}
