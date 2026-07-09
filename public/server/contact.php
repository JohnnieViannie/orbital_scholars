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

// Check if form type is set
if (empty($data['type'])) {
    echo json_encode(array("success" => false, "message" => "Form type is required."));
    exit();
}

// Process different form types
switch ($data['type']) {
    case 'contact':
        processContactForm($data);
        break;
    case 'apply':
        processApplicationForm($data);
        break;
    case 'newsletter':
        processNewsletterForm($data);
        break;
    case 'partner':
        processPartnerForm($data);
        break;
    default:
        echo json_encode(array("success" => false, "message" => "Invalid form type."));
        break;
}

/**
 * Process Contact Form
 */
function processContactForm($data)
{
    global $pdo;

    // Check required fields for contact form
    $requiredFields = ['name', 'email', 'subject', 'message', 'formType'];
    $missingFields = [];

    foreach ($requiredFields as $field) {
        if (empty($data[$field])) {
            $missingFields[] = $field;
        }
    }

    if (!empty($missingFields)) {
        echo json_encode(array("success" => false, "message" => "Missing required fields: " . implode(', ', $missingFields)));
        return;
    }

    try {
        // Sanitize form data
        $name = htmlspecialchars(trim($data['name']));
        $email = filter_var(trim($data['email']), FILTER_SANITIZE_EMAIL);
        $subject = htmlspecialchars(trim($data['subject']));
        $message = htmlspecialchars(trim($data['message']));
        $formType = htmlspecialchars(trim($data['formType']));
        $phone = !empty($data['phone']) ? htmlspecialchars(trim($data['phone'])) : null;
        $country = !empty($data['country']) ? htmlspecialchars(trim($data['country'])) : null;

        // Validate email
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            echo json_encode(array("success" => false, "message" => "Invalid email address."));
            return;
        }

        // Store contact in database
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

        // Check if email exists in database for this form type
        $stmt = $pdo->prepare("SELECT COUNT(*) FROM contact_submissions WHERE email = :email AND form_type = :form_type");
        $stmt->execute([':email' => $email, ':form_type' => $formType]);
        $count = $stmt->fetchColumn();

        if ($count > 0) {
          
        } else {

        // Insert into database
        $stmt = $pdo->prepare("INSERT INTO contact_submissions (name, email, phone, country, subject, message, form_type, created_at) 
                               VALUES (:name, :email, :phone, :country, :subject, :message, :form_type, NOW())");
        $stmt->execute([
            ':name' => $name,
            ':email' => $email,
            ':phone' => $phone,
            ':country' => $country,
            ':subject' => $subject,
            ':message' => $message,
            ':form_type' => $formType
        ]);

        $submissionId = $pdo->lastInsertId();
    }
        // Send email notifications - ONLY return success if email is sent
        $adminEmailSent = sendEmailNotification($formType, [
            'name' => $name,
            'email' => $email,
            'phone' => $phone,
            'country' => $country,
            'subject' => $subject,
            'message' => $message
        ]);

        // Send auto-reply to user
        $userEmailSent = sendAutoReply($email, $name, $formType);

        // Check if emails were sent successfully
        if ($adminEmailSent && $userEmailSent) {
            echo json_encode(array(
                "success" => true,
                "message" => "Thank you for your $formType form submission! We've sent a confirmation email and will get back to you within 24 hours.",
                
            ));
        } else {
            // Even if emails failed, we still stored the submission
            echo json_encode(array(
                "success" => false,
                "message" => "Your form was received but there was an issue sending the confirmation email. We'll still review your submission.",
                
            ));
        }

    } catch (Exception $e) {
        echo json_encode(array("success" => false, "message" => "Error: " . $e->getMessage()));
    }
}

/**
 * Process Application Form
 */
function processApplicationForm($data)
{
    global $pdo;

    // Check required fields for application form
    $requiredFields = ['name', 'email', 'phone', 'country', 'program', 'educationLevel'];
    $missingFields = [];

    foreach ($requiredFields as $field) {
        if (empty($data[$field])) {
            $missingFields[] = $field;
        }
    }

    if (!empty($missingFields)) {
        echo json_encode(array("success" => false, "message" => "Missing required fields: " . implode(', ', $missingFields)));
        return;
    }

    try {
        // Sanitize form data
        $name = htmlspecialchars(trim($data['name']));
        $email = filter_var(trim($data['email']), FILTER_SANITIZE_EMAIL);
        $phone = htmlspecialchars(trim($data['phone']));
        $country = htmlspecialchars(trim($data['country']));
        $program = htmlspecialchars(trim($data['program']));
        $educationLevel = htmlspecialchars(trim($data['educationLevel']));
        $additionalInfo = !empty($data['additionalInfo']) ? htmlspecialchars(trim($data['additionalInfo'])) : null;

        // Validate email
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            echo json_encode(array("success" => false, "message" => "Invalid email address."));
            return;
        }

        // Store application in database
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

        // Check for duplicate application
        $stmt = $pdo->prepare("SELECT COUNT(*) FROM applications WHERE email = :email AND program = :program");
        $stmt->execute([':email' => $email, ':program' => $program]);
        $count = $stmt->fetchColumn();

        if ($count > 0) {
            echo json_encode(array("success" => false, "message" => "You have already applied for this program."));
            return;
        }

        // Insert into database
        $stmt = $pdo->prepare("INSERT INTO applications (name, email, phone, country, program, education_level, additional_info, status, created_at) 
                               VALUES (:name, :email, :phone, :country, :program, :education_level, :additional_info, 'pending', NOW())");
        $stmt->execute([
            ':name' => $name,
            ':email' => $email,
            ':phone' => $phone,
            ':country' => $country,
            ':program' => $program,
            ':education_level' => $educationLevel,
            ':additional_info' => $additionalInfo
        ]);

        $applicationId = $pdo->lastInsertId();

        // Send application confirmation to user
        $userEmailSent = sendApplicationConfirmation($email, $name, $program);

        // Send notification to admin
        $adminEmailSent = sendApplicationNotification($name, $email, $program);

        // Check if emails were sent successfully
        if ($userEmailSent && $adminEmailSent) {
            echo json_encode(array(
                "success" => true,
                "message" => "Your application has been submitted successfully! We've sent a confirmation email and will review it soon.",
                "applicationId" => $applicationId
            ));
        } else {
            // Even if emails failed, we still stored the application
            echo json_encode(array(
                "success" => false,
                "message" => "Your application was received but there was an issue sending the confirmation email. We'll still review your application.",
                "applicationId" => $applicationId
            ));
        }

    } catch (Exception $e) {
        echo json_encode(array("success" => false, "message" => "Error: " . $e->getMessage()));
    }
}

/**
 * Process Newsletter Subscription
 */
function processNewsletterForm($data)
{
    global $pdo;

    if (empty($data['email'])) {
        echo json_encode(array("success" => false, "message" => "Email is required for newsletter subscription."));
        return;
    }

    try {
        $email = filter_var(trim($data['email']), FILTER_SANITIZE_EMAIL);

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            echo json_encode(array("success" => false, "message" => "Invalid email address."));
            return;
        }

        // Check if already subscribed
        $stmt = $pdo->prepare("SELECT COUNT(*) FROM newsletter_subscribers WHERE email = :email");
        $stmt->execute([':email' => $email]);
        $count = $stmt->fetchColumn();

        if ($count > 0) {
            echo json_encode(array("success" => false, "message" => "You're already subscribed to our newsletter."));
            return;
        }

        // Insert into database
        $stmt = $pdo->prepare("INSERT INTO newsletter_subscribers (email, subscribed_at, status) 
                               VALUES (:email, NOW(), 'active')");
        $stmt->execute([':email' => $email]);

        $subscriberId = $pdo->lastInsertId();

        // Send welcome email
        $emailSent = sendNewsletterWelcome($email);

        if ($emailSent) {
            echo json_encode(array(
                "success" => true,
                "message" => "You've successfully subscribed to our newsletter! A welcome email has been sent to you."
            ));
        } else {
            // Even if email failed, we still stored the subscription
            echo json_encode(array(
                "success" => false,
                "message" => "You've been subscribed but there was an issue sending the welcome email. You'll still receive future newsletters."
            ));
        }

    } catch (Exception $e) {
        echo json_encode(array("success" => false, "message" => "Error: " . $e->getMessage()));
    }
}

/**
 * Process Partner/Agent Form
 */
function processPartnerForm($data)
{
    global $pdo;

    $requiredFields = ['name', 'email', 'phone', 'company', 'partnerType', 'message'];
    $missingFields = [];

    foreach ($requiredFields as $field) {
        if (empty($data[$field])) {
            $missingFields[] = $field;
        }
    }

    if (!empty($missingFields)) {
        echo json_encode(array("success" => false, "message" => "Missing required fields: " . implode(', ', $missingFields)));
        return;
    }

    try {
        // Sanitize form data
        $name = htmlspecialchars(trim($data['name']));
        $email = filter_var(trim($data['email']), FILTER_SANITIZE_EMAIL);
        $phone = htmlspecialchars(trim($data['phone']));
        $company = htmlspecialchars(trim($data['company']));
        $partnerType = htmlspecialchars(trim($data['partnerType']));
        $message = htmlspecialchars(trim($data['message']));
        $country = !empty($data['country']) ? htmlspecialchars(trim($data['country'])) : null;
        $website = !empty($data['website']) ? htmlspecialchars(trim($data['website'])) : null;

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            echo json_encode(array("success" => false, "message" => "Invalid email address."));
            return;
        }

        // Store partner inquiry
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

        $stmt = $pdo->prepare("INSERT INTO partner_inquiries (name, email, phone, company, partner_type, country, website, message, created_at) 
                               VALUES (:name, :email, :phone, :company, :partner_type, :country, :website, :message, NOW())");
        $stmt->execute([
            ':name' => $name,
            ':email' => $email,
            ':phone' => $phone,
            ':company' => $company,
            ':partner_type' => $partnerType,
            ':country' => $country,
            ':website' => $website,
            ':message' => $message
        ]);

        $inquiryId = $pdo->lastInsertId();

        // Send partner notification to admin
        $adminEmailSent = sendPartnerNotification($data);

        // Send auto-reply to user
        $userEmailSent = sendPartnerAutoReply($email, $name, $company);

        // Check if emails were sent successfully
        if ($adminEmailSent && $userEmailSent) {
            echo json_encode(array(
                "success" => true,
                "message" => "Thank you for your partnership inquiry! We've sent a confirmation email and our team will contact you soon.",
                "inquiryId" => $inquiryId
            ));
        } else {
            // Even if emails failed, we still stored the inquiry
            echo json_encode(array(
                "success" => false,
                "message" => "Your partnership inquiry was received but there was an issue sending the confirmation email. We'll still review your inquiry.",
                "inquiryId" => $inquiryId
            ));
        }

    } catch (Exception $e) {
        echo json_encode(array("success" => false, "message" => "Error: " . $e->getMessage()));
    }
}

/**
 * Send Email Notification to Admin - Returns boolean
 */
function sendEmailNotification($formType, $data)
{
    try {
        $mail = new PHPMailer(true);

        // Server settings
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
        $mail->addAddress('info@orbitscholars.com', 'Orbit Scholars Team');
        if (!empty($data['email'])) {
            $mail->addReplyTo($data['email'], $data['name']);
        }

        // Content
        $mail->isHTML(true);
        $mail->Subject = "New $formType Form Submission - Orbit Scholars";

        // Construct email body
        $emailBody = "<h2>New $formType Form Submission</h2>";
        $emailBody .= "<p><strong>Time:</strong> " . date('Y-m-d H:i:s') . "</p>";

        foreach ($data as $key => $value) {
            if (!empty($value)) {
                $emailBody .= "<p><strong>" . ucfirst($key) . ":</strong> " . htmlspecialchars($value) . "</p>";
            }
        }

        $mail->Body = $emailBody;
        $mail->AltBody = strip_tags($emailBody);

        return $mail->send();

    } catch (Exception $e) {
        error_log("Email sending failed: " . $e->getMessage());
        return false;
    }
}

/**
 * Send Auto-Reply to User - Returns boolean
 */
function sendAutoReply($toEmail, $toName, $formType)
{
    try {
        $mail = new PHPMailer(true);

        // Server settings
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
        $mail->addAddress($toEmail, $toName);

        // Content
        $mail->isHTML(true);
        $mail->Subject = "Thank you for contacting Orbit Scholars";

        // Auto-reply message
        $emailBody = "<div style='font-family: Arial, sans-serif; line-height: 1.6;'>";
        $emailBody .= "<h2 style='color: #333;'>Thank You for Contacting Orbit Scholars</h2>";
        $emailBody .= "<p>Dear " . htmlspecialchars($toName) . ",</p>";
        $emailBody .= "<p>Thank you for submitting your $formType form. We have received your inquiry and our team will review it shortly.</p>";
        $emailBody .= "<p>We typically respond within <strong>24 hours</strong> during business days.</p>";
        $emailBody .= "<p>In the meantime, you can:</p>";
        $emailBody .= "<ul>";
        $emailBody .= "<li>Visit our website for more information</li>";
        $emailBody .= "<li>Check our blog for the latest updates</li>";
        $emailBody .= "<li>Follow us on social media for news and tips</li>";
        $emailBody .= "</ul>";
        $emailBody .= "<p>Best regards,<br>The Orbit Scholars Team</p>";
        $emailBody .= "<hr>";
        $emailBody .= "<p style='font-size: 12px; color: #666;'>";
        $emailBody .= "This is an automated message. Please do not reply to this email.</p>";
        $emailBody .= "</div>";

        $mail->Body = $emailBody;
        $mail->AltBody = strip_tags($emailBody);

        return $mail->send();

    } catch (Exception $e) {
        error_log("Auto-reply email failed: " . $e->getMessage());
        return false;
    }
}

/**
 * Send Application Confirmation - Returns boolean
 */
function sendApplicationConfirmation($toEmail, $toName, $program)
{
    try {
        $mail = new PHPMailer(true);

        // Server settings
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
        $mail->addAddress($toEmail, $toName);

        // Content
        $mail->isHTML(true);
        $mail->Subject = "Application Received - Orbit Scholars";

        $emailBody = "<div style='font-family: Arial, sans-serif; line-height: 1.6;'>";
        $emailBody .= "<h2 style='color: #333;'>Application Submitted Successfully</h2>";
        $emailBody .= "<p>Dear " . htmlspecialchars($toName) . ",</p>";
        $emailBody .= "<p>We have received your application for <strong>" . htmlspecialchars($program) . "</strong>.</p>";
        $emailBody .= "<p>Our admissions team will review your application and contact you within <strong>3-5 business days</strong>.</p>";
        $emailBody .= "<p><strong>Next Steps:</strong></p>";
        $emailBody .= "<ol>";
        $emailBody .= "<li>Application review by our team</li>";
        $emailBody .= "<li>Document verification (if applicable)</li>";
        $emailBody .= "<li>Schedule consultation session</li>";
        $emailBody .= "<li>Receive admission decision</li>";
        $emailBody .= "</ol>";
        $emailBody .= "<p>If you have any questions, please don't hesitate to contact us.</p>";
        $emailBody .= "<p>Best regards,<br>The Orbit Scholars Team</p>";
        $emailBody .= "</div>";

        $mail->Body = $emailBody;
        $mail->AltBody = strip_tags($emailBody);

        return $mail->send();

    } catch (Exception $e) {
        error_log("Application confirmation email failed: " . $e->getMessage());
        return false;
    }
}

/**
 * Send Newsletter Welcome Email - Returns boolean
 */
function sendNewsletterWelcome($toEmail)
{
    try {
        $mail = new PHPMailer(true);

        // Server settings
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

        // Content
        $mail->isHTML(true);
        $mail->Subject = "Welcome to Orbit Scholars Newsletter";

        $emailBody = "<div style='font-family: Arial, sans-serif; line-height: 1.6;'>";
        $emailBody .= "<h2 style='color: #333;'>Welcome to Orbit Scholars!</h2>";
        $emailBody .= "<p>Thank you for subscribing to our newsletter.</p>";
        $emailBody .= "<p>You'll now receive:</p>";
        $emailBody .= "<ul>";
        $emailBody .= "<li>Latest study abroad opportunities</li>";
        $emailBody .= "<li>Scholarship announcements</li>";
        $emailBody .= "<li>Tips for successful applications</li>";
        $emailBody .= "<li>Webinar and event invitations</li>";
        $emailBody .= "</ul>";
        $emailBody .= "<p>Stay tuned for valuable insights and opportunities!</p>";
        $emailBody .= "<p>Best regards,<br>The Orbit Scholars Team</p>";
        $emailBody .= "</div>";

        $mail->Body = $emailBody;
        $mail->AltBody = strip_tags($emailBody);

        return $mail->send();

    } catch (Exception $e) {
        error_log("Newsletter welcome email failed: " . $e->getMessage());
        return false;
    }
}

/**
 * Send Partner Notification - Returns boolean
 */
function sendPartnerNotification($data)
{
    return sendEmailNotification('Partner Inquiry', $data);
}

/**
 * Send Partner Auto-Reply - Returns boolean
 */
function sendPartnerAutoReply($toEmail, $toName, $company)
{
    try {
        $mail = new PHPMailer(true);

        // Server settings
        $mail->isSMTP();
        $mail->Host = 'mail.orbitscholars.com';
        $mail->SMTPAuth = true;
        $mail->Username = 'info@orbitscholars.com';
        $mail->Password = 'ajXs8k2EXbnuba6R7Ba';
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
        $mail->addAddress($toEmail, $toName);

        // Content
        $mail->isHTML(true);
        $mail->Subject = "Partnership Inquiry Received - Orbit Scholars";

        $emailBody = "<div style='font-family: Arial, sans-serif; line-height: 1.6;'>";
        $emailBody .= "<h2 style='color: #333;'>Thank You for Your Partnership Interest</h2>";
        $emailBody .= "<p>Dear " . htmlspecialchars($toName) . " (" . htmlspecialchars($company) . "),</p>";
        $emailBody .= "<p>We have received your partnership inquiry and are excited to learn about your interest in collaborating with Orbit Scholars.</p>";
        $emailBody .= "<p>Our partnership team will review your inquiry and contact you within <strong>2-3 business days</strong> to discuss potential collaboration opportunities.</p>";
        $emailBody .= "<p>In the meantime, feel free to explore our website to learn more about our services and impact.</p>";
        $emailBody .= "<p>Best regards,<br>The Orbit Scholars Partnership Team</p>";
        $emailBody .= "</div>";

        $mail->Body = $emailBody;
        $mail->AltBody = strip_tags($emailBody);

        return $mail->send();

    } catch (Exception $e) {
        error_log("Partner auto-reply email failed: " . $e->getMessage());
        return false;
    }
}

/**
 * Send Application Notification to Admin - Returns boolean
 */
function sendApplicationNotification($name, $email, $program)
{
    try {
        $mail = new PHPMailer(true);

        // Server settings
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
        $mail->addAddress('info@orbitscholars.com', 'Admissions Team');

        // Content
        $mail->isHTML(true);
        $mail->Subject = "New Program Application - " . htmlspecialchars($program);

        $emailBody = "<div style='font-family: Arial, sans-serif; line-height: 1.6;'>";
        $emailBody .= "<h2 style='color: #333;'>New Program Application Received</h2>";
        $emailBody .= "<p><strong>Applicant:</strong> " . htmlspecialchars($name) . "</p>";
        $emailBody .= "<p><strong>Email:</strong> " . htmlspecialchars($email) . "</p>";
        $emailBody .= "<p><strong>Program:</strong> " . htmlspecialchars($program) . "</p>";
        $emailBody .= "<p><strong>Submitted:</strong> " . date('Y-m-d H:i:s') . "</p>";
        $emailBody .= "<p>Please review this application in the admin panel.</p>";
        $emailBody .= "</div>";

        $mail->Body = $emailBody;
        $mail->AltBody = strip_tags($emailBody);

        return $mail->send();

    } catch (Exception $e) {
        error_log("Application notification email failed: " . $e->getMessage());
        return false;
    }
}
?>