<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    echo json_encode(["success" => false, "message" => "Invalid request method."]);
    exit;
}

$input = json_decode(file_get_contents("php://input"), true);

$name    = htmlspecialchars(trim($input["name"]    ?? ""));
$email   = htmlspecialchars(trim($input["email"]   ?? ""));
$phone   = htmlspecialchars(trim($input["phone"]   ?? ""));
$subject = htmlspecialchars(trim($input["subject"] ?? ""));
$message = htmlspecialchars(trim($input["message"] ?? ""));

if (!$name || !$email || !$subject || !$message) {
    echo json_encode(["success" => false, "message" => "Required fields missing."]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(["success" => false, "message" => "Invalid email address."]);
    exit;
}

$to      = "anilsjadhav353@gmail.com";
$mail_subject = "New Enquiry: $subject — from $name";

$body = "
<!DOCTYPE html>
<html>
<head>
  <meta charset='UTF-8'>
  <style>
    body { font-family: Arial, sans-serif; background: #f4fffe; margin: 0; padding: 0; }
    .wrapper { max-width: 600px; margin: 30px auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
    .header { background: #0e9e8a; padding: 32px 40px; text-align: center; }
    .header h1 { color: #ffffff; margin: 0; font-size: 22px; letter-spacing: -0.3px; }
    .header p { color: rgba(255,255,255,0.8); margin: 6px 0 0; font-size: 13px; }
    .body { padding: 36px 40px; }
    .field { margin-bottom: 22px; }
    .field label { display: block; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #6b9e96; margin-bottom: 5px; }
    .field p { margin: 0; font-size: 15px; color: #0d2b26; line-height: 1.6; }
    .message-box { background: #f0faf8; border-left: 4px solid #0e9e8a; border-radius: 0 8px 8px 0; padding: 16px 20px; }
    .message-box p { color: #2e5a53; font-size: 15px; line-height: 1.7; margin: 0; }
    .row { display: flex; gap: 24px; }
    .row .field { flex: 1; }
    .footer { background: #075f54; padding: 20px 40px; text-align: center; }
    .footer p { color: rgba(255,255,255,0.55); font-size: 12px; margin: 0; }
    .footer strong { color: #00d4bb; }
    .badge { display: inline-block; background: rgba(255,255,255,0.12); color: #ffffff; font-size: 11px; padding: 4px 12px; border-radius: 50px; margin-top: 8px; }
  </style>
</head>
<body>
  <div class='wrapper'>
    <div class='header'>
      <h1>&#43; Newlife Healthcare</h1>
      <p>New enquiry received from your website</p>
    </div>
    <div class='body'>
      <div class='row'>
        <div class='field'>
          <label>Full Name</label>
          <p>$name</p>
        </div>
        <div class='field'>
          <label>Phone</label>
          <p>$phone</p>
        </div>
      </div>
      <div class='field'>
        <label>Email Address</label>
        <p><a href='mailto:$email' style='color:#0e9e8a;'>$email</a></p>
      </div>
      <div class='field'>
        <label>Subject</label>
        <p>$subject</p>
      </div>
      <div class='field'>
        <label>Message</label>
        <div class='message-box'>
          <p>$message</p>
        </div>
      </div>
    </div>
    <div class='footer'>
      <p>Sent via <strong>newlifehealthcare.in</strong> contact form</p>
      <span class='badge'>Shop No.34, Amar Samruddhi, Hadapsar, Pune – 411028</span>
    </div>
  </div>
</body>
</html>
";

$headers  = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/html; charset=UTF-8\r\n";
$headers .= "From: Newlife Healthcare <no-reply@newlifehealthcare.in>\r\n";
$headers .= "Reply-To: $name <$email>\r\n";

$sent = mail($to, $mail_subject, $body, $headers);

if ($sent) {
    echo json_encode(["success" => true, "message" => "Message sent successfully."]);
} else {
    echo json_encode(["success" => false, "message" => "Mail server error. Please call us directly."]);
}
?>