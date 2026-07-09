<?php
// Enable CORS (Cross-Origin Resource Sharing)
header('Access-Control-Allow-Origin: *');
header("Access-Control-Allow-Methods: HEAD, GET, POST, PUT, PATCH, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: X-API-KEY, Origin, X-Requested-With, Content-Type, Accept, Access-Control-Request-Method, Access-Control-Request-Headers, Authorization");
header('Content-Type: application/json');

// Enable PHP error reporting for debugging
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Include PHPMailer classes
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Include the Composer autoloader and database configuration
require_once 'vendor/autoload.php';
include 'config.php';

// Decode the JSON data sent from the frontend
$data = json_decode(file_get_contents('php://input'), true);

// If no JSON data, check for form data
if (empty($data)) {
    $data = $_POST;
}

// Check if email is provided
if (empty($data['email'])) {
    echo json_encode(array("success" => false, "message" => "Email is required for newsletter subscription."));
    exit();
}

try {
    $email = filter_var(trim($data['email']), FILTER_SANITIZE_EMAIL);

    // Validate email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(array("success" => false, "message" => "Invalid email address."));
        exit();
    }

    // Connect to database
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Check if already subscribed
    $stmt = $pdo->prepare("SELECT COUNT(*) FROM newsletter_subscribers WHERE email = :email");
    $stmt->execute([':email' => $email]);
    $count = $stmt->fetchColumn();

    if ($count > 0) {
        echo json_encode(array("success" => false, "message" => "You're already subscribed to our newsletter."));
        exit();
    }

    // Insert into database
    $stmt = $pdo->prepare("INSERT INTO newsletter_subscribers (email, subscribed_at, status) 
                           VALUES (:email, NOW(), 'active')");
    $stmt->execute([
        ':email' => $email,
       
    ]);

    $subscriberId = $pdo->lastInsertId();

    // Send welcome email
    $emailSent = sendNewsletterWelcome($email, $subscriberId);

    // Send notification to admin
    $adminNotified = sendNewSubscriberNotification($email);

    if ($emailSent) {
        echo json_encode(array(
            "success" => true,
            "message" => "You've successfully subscribed to our newsletter! A welcome email has been sent to you.",
            "subscriberId" => $subscriberId
        ));
    } else {
        // Even if email failed, we still stored the subscription
        echo json_encode(array(
            "success" => false,
            "message" => "You've been subscribed but there was an issue sending the welcome email. You'll still receive future newsletters.",
            "subscriberId" => $subscriberId
        ));
    }

} catch (Exception $e) {
    echo json_encode(array("success" => false, "message" => "Error: " . $e->getMessage()));
}

/**
 * Send Newsletter Welcome Email - Returns boolean
 */
function sendNewsletterWelcome($toEmail, $subscriberId)
{
    try {
        $mail = new PHPMailer(true);

        // Server settings - Update these with your Orbit Scholars settings
        $mail->isSMTP();
        $mail->Host = 'mail.orbitscholars.com';
        $mail->SMTPAuth = true;
        $mail->Username = 'info@orbitscholars.com';
        $mail->Password = 'au55SeDqrZc7nHjrLhbkq';
        $mail->SMTPSecure = 'ssl';
        $mail->Port = 465;
        $mail->SMTPOptions = array(
            'ssl' => array(
                'verify_peer' => false,
                'verify_peer_name' => false,
                'allow_self_signed' => true
            )
        );

        // Recipients
        $mail->setFrom('info@orbitscholars.com', 'Orbit Scholars');
        $mail->addAddress($toEmail);

        // Generate unsubscribe link with subscriber ID
        $unsubscribeLink = "https://orbitscholars.com/unsubscribe?token=" . md5($subscriberId . $toEmail . 'orbitscholars');

        // Content
        $mail->isHTML(true);
        $mail->Subject = "Welcome to Orbit Scholars Newsletter!";

        $emailBody = "<!DOCTYPE html>
        <html>
        <head>
            <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
                .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
                .welcome-title { font-size: 28px; margin-bottom: 20px; color: #333; }
                .features { margin: 20px 0; }
                .feature-item { background: white; padding: 15px; margin: 10px 0; border-radius: 5px; border-left: 4px solid #667eea; }
                .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #666; text-align: center; }
                .unsubscribe { font-size: 12px; color: #999; margin-top: 20px; }
                .btn-primary { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block; margin: 10px 0; }
            </style>
        </head>
        <body>
            <div class='container'>
                <div class='header'>
                    <h1 style='margin: 0;'>Welcome to Orbit Scholars!</h1>
                </div>
                <div class='content'>
                    <h2 class='welcome-title'>🎉 Thank You for Subscribing!</h2>
                    
                    <p>We're excited to have you join our community of ambitious students and educators. As a subscriber, you'll be among the first to receive:</p>
                    
                    <div class='features'>
                        <div class='feature-item'>
                            <strong>📚 Latest Study Abroad Opportunities</strong>
                            <p>Exclusive access to universities, scholarships, and programs worldwide</p>
                        </div>
                        <div class='feature-item'>
                            <strong>💰 Scholarship Announcements</strong>
                            <p>Timely updates on fully-funded and partial scholarships</p>
                        </div>
                        <div class='feature-item'>
                            <strong>🎯 Application Tips & Strategies</strong>
                            <p>Expert advice to help you craft winning applications</p>
                        </div>
                        <div class='feature-item'>
                            <strong>📅 Webinar & Event Invitations</strong>
                            <p>Live sessions with admissions officers and successful alumni</p>
                        </div>
                        <div class='feature-item'>
                            <strong>🌍 Student Success Stories</strong>
                            <p>Inspiration from students who've achieved their study abroad dreams</p>
                        </div>
                    </div>
                    
                    <div style='text-align: center; margin: 30px 0;'>
                        <a href='https://orbitscholars.com/blog' class='btn-primary'>Explore Our Latest Articles</a>
                    </div>
                    
                    <p><strong>What to expect:</strong><br>
                    • Our newsletter is sent once a week (usually on Fridays)<br>
                    • No spam - we respect your inbox<br>
                    • Unsubscribe anytime with one click</p>
                    
                    <p>In the meantime, feel free to explore our website to learn more about our services.</p>
                    
                    <p>Best regards,<br>
                    <strong>The Orbit Scholars Team</strong></p>
                    
                    <div class='footer'>
                        <p>Orbit Scholars<br>
                        Transforming Education, One Student at a Time</p>
                        
                        <div class='unsubscribe'>
                            <p>You received this email because you subscribed to Orbit Scholars newsletter.<br>
                            <a href='$unsubscribeLink'>Click here to unsubscribe</a></p>
                        </div>
                    </div>
                </div>
            </div>
        </body>
        </html>";

        $mail->Body = $emailBody;
        $mail->AltBody = strip_tags(str_replace(["<br>", "</p>", "</div>"], "\n", $emailBody));

        return $mail->send();

    } catch (Exception $e) {
        error_log("Newsletter welcome email failed: " . $e->getMessage());
        return false;
    }
}

/**
 * Send New Subscriber Notification to Admin
 */
function sendNewSubscriberNotification($subscriberEmail)
{
    try {
        $mail = new PHPMailer(true);

        // Server settings - Update these with your Orbit Scholars settings
        $mail->isSMTP();
        $mail->Host = 'mail.orbitscholars.com';
        $mail->SMTPAuth = true;
        $mail->Username = 'info@orbitscholars.com';
        $mail->Password = 'zhhbF8yJ7DPVhNxkSawC';
        $mail->SMTPSecure = 'ssl';
        $mail->Port = 465;
        $mail->SMTPOptions = array(
            'ssl' => array(
                'verify_peer' => false,
                'verify_peer_name' => false,
                'allow_self_signed' => true
            )
        );

        // Recipients
        $mail->setFrom('info@orbitscholars.com', 'Orbit Scholars Newsletter');
        $mail->addAddress('info@orbitscholars.com', 'Orbit Scholars Team');

        // Content
        $mail->isHTML(true);
        $mail->Subject = "🎉 New Newsletter Subscriber - Orbit Scholars";

        $emailBody = "<!DOCTYPE html>
        <html>
        <head>
            <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
                .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
                .stats { background: white; padding: 20px; border-radius: 5px; margin: 20px 0; }
                .stat-item { padding: 10px 0; border-bottom: 1px solid #eee; }
                .stat-label { font-weight: bold; color: #667eea; }
            </style>
        </head>
        <body>
            <div class='container'>
                <div class='header'>
                    <h2 style='margin: 0;'>New Newsletter Subscriber</h2>
                </div>
                <div class='content'>
                    <h3>New Subscriber Details</h3>
                    
                    <div class='stats'>
                        <div class='stat-item'>
                            <span class='stat-label'>📧 Email:</span>
                            <span>$subscriberEmail</span>
                        </div>
                        <div class='stat-item'>
                            <span class='stat-label'>📅 Date & Time:</span>
                            <span>" . date('Y-m-d H:i:s') . "</span>
                        </div>
                        <div class='stat-item'>
                            <span class='stat-label'>📍 Source:</span>
                            <span>Website Form</span>
                        </div>
                    </div>
                    
                    <p>This subscriber has been added to the newsletter database and has received a welcome email.</p>
                    
                    <p><strong>Total Subscribers:</strong> [You can query count from database here]</p>
                    
                    <hr style='margin: 30px 0;'>
                    
                    <p><small>This is an automated notification from Orbit Scholars newsletter system.</small></p>
                </div>
            </div>
        </body>
        </html>";

        $mail->Body = $emailBody;
        $mail->AltBody = "New Newsletter Subscriber\n\nEmail: $subscriberEmail\nDate: " . date('Y-m-d H:i:s') . "\nSource: Website Form\n\nThis is an automated notification.";

        return $mail->send();

    } catch (Exception $e) {
        error_log("New subscriber notification email failed: " . $e->getMessage());
        return false;
    }
}

// Database table creation SQL:
/*
CREATE TABLE newsletter_subscribers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) NOT NULL UNIQUE,
    subscribed_at DATETIME NOT NULL,
    last_contacted DATETIME,
    status VARCHAR(20) DEFAULT 'active',
    source VARCHAR(50) DEFAULT 'website',
    unsubscribed_at DATETIME,
    unsubscribe_reason TEXT,
    metadata JSON,
    INDEX idx_email (email),
    INDEX idx_status (status),
    INDEX idx_subscribed_at (subscribed_at)
);
*/
?>