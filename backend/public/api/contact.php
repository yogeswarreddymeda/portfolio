<?php
declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;

header('Content-Type: application/json; charset=utf-8');

function respond(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, ['message' => 'Use POST to send a message.']);
}

if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 16000) {
    respond(413, ['message' => 'Your message is too large.']);
}

$autoload = dirname(__DIR__, 2) . '/vendor/autoload.php';
if (!is_file($autoload)) {
    error_log('Contact API dependencies are missing. Run composer install in the backend folder.');
    respond(503, ['message' => 'The contact form is not configured yet. Please email me directly.']);
}

require $autoload;
Dotenv\Dotenv::createImmutable(dirname(__DIR__, 2))->safeLoad();

$payload = json_decode(file_get_contents('php://input') ?: '', true);
if (!is_array($payload)) {
    respond(400, ['message' => 'Please submit a valid contact form.']);
}

$name = trim((string) ($payload['name'] ?? ''));
$email = trim((string) ($payload['email'] ?? ''));
$message = trim((string) ($payload['message'] ?? ''));

if ($name === '' || strlen($name) > 120) {
    respond(422, ['message' => 'Enter your name (up to 120 characters).']);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254) {
    respond(422, ['message' => 'Enter a valid email address.']);
}
if ($message === '' || strlen($message) > 5000) {
    respond(422, ['message' => 'Enter a message (up to 5,000 characters).']);
}

$host = trim((string) ($_ENV['SMTP_HOST'] ?? ''));
$username = trim((string) ($_ENV['SMTP_USERNAME'] ?? ''));
$password = trim((string) ($_ENV['SMTP_PASSWORD'] ?? ''));
$recipient = trim((string) ($_ENV['CONTACT_TO'] ?? ''));
$fromEmail = trim((string) ($_ENV['SMTP_FROM_EMAIL'] ?? $username));

if ($host === '' || $username === '' || $password === '' || !filter_var($recipient, FILTER_VALIDATE_EMAIL)) {
    respond(503, ['message' => 'The contact form is not configured yet. Please email me directly.']);
}

try {
    $mailer = new PHPMailer(true);
    $mailer->isSMTP();
    $mailer->Host = $host;
    $mailer->SMTPAuth = true;
    $mailer->Username = $username;
    $mailer->Password = $password;
    $mailer->Port = (int) ($_ENV['SMTP_PORT'] ?? 587);
    $mailer->CharSet = PHPMailer::CHARSET_UTF8;

    $secure = strtolower(trim((string) ($_ENV['SMTP_SECURE'] ?? 'tls')));
    if ($secure === 'ssl') {
        $mailer->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    } else {
        $mailer->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    }

    $mailer->setFrom($fromEmail, (string) ($_ENV['SMTP_FROM_NAME'] ?? 'Portfolio contact form'));
    $mailer->addAddress($recipient);
    $mailer->addReplyTo($email, $name);
    $mailer->Subject = 'Portfolio contact form message';
    $mailer->Body = "Name: {$name}\nEmail: {$email}\n\nMessage:\n{$message}";
    $mailer->send();

    respond(200, ['message' => 'Message sent. Thanks for getting in touch!']);
} catch (Throwable $error) {
    error_log('Contact form email failed: ' . $error->getMessage());
    respond(502, ['message' => 'Could not send your message right now. Please try again or email me directly.']);
}
