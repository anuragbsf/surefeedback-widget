<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Verify Your Email Address</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f8fafc;
            margin: 0;
            padding: 0;
            line-height: 1.6;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            overflow: hidden;
        }
        .header {
            background: linear-gradient(135deg, #10b981 0%, #059669 100%);
            color: white;
            text-align: center;
            padding: 40px 20px;
        }
        .header h1 {
            margin: 0;
            font-size: 28px;
            font-weight: 700;
        }
        .header p {
            margin: 10px 0 0 0;
            font-size: 16px;
            opacity: 0.9;
        }
        .content {
            padding: 40px 30px;
        }
        .greeting {
            font-size: 24px;
            color: #374151;
            margin-bottom: 20px;
        }
        .message {
            color: #6b7280;
            font-size: 16px;
            margin-bottom: 30px;
        }
        .verification-box {
            background: linear-gradient(135deg, #ecfdf5 0%, #f0fdf4 100%);
            border: 2px solid #10b981;
            border-radius: 8px;
            padding: 30px;
            text-align: center;
            margin: 30px 0;
        }
        .verification-icon {
            font-size: 48px;
            margin-bottom: 20px;
        }
        .verification-title {
            font-size: 20px;
            font-weight: 600;
            color: #065f46;
            margin-bottom: 15px;
        }
        .verification-text {
            color: #047857;
            margin-bottom: 25px;
            font-size: 14px;
        }
        .cta {
            text-align: center;
            margin: 40px 0 30px 0;
        }
        .btn {
            display: inline-block;
            background: linear-gradient(135deg, #10b981 0%, #059669 100%);
            color: white;
            text-decoration: none;
            padding: 15px 30px;
            border-radius: 6px;
            font-weight: 600;
            font-size: 16px;
            transition: transform 0.2s;
        }
        .btn:hover {
            transform: translateY(-2px);
        }
        .alternative {
            background-color: #f9fafb;
            padding: 25px;
            border-radius: 6px;
            margin: 30px 0;
        }
        .alternative-title {
            color: #374151;
            font-weight: 600;
            margin-bottom: 10px;
            font-size: 16px;
        }
        .alternative-text {
            color: #6b7280;
            font-size: 14px;
            margin-bottom: 15px;
        }
        .token-box {
            background-color: #ffffff;
            border: 1px solid #d1d5db;
            border-radius: 4px;
            padding: 15px;
            font-family: 'Courier New', monospace;
            font-size: 14px;
            word-break: break-all;
            color: #374151;
            text-align: center;
        }
        .security-notice {
            background-color: #fef3c7;
            border-left: 4px solid #f59e0b;
            padding: 20px;
            margin: 30px 0;
        }
        .security-title {
            color: #92400e;
            font-weight: 600;
            margin-bottom: 10px;
        }
        .security-text {
            color: #92400e;
            font-size: 14px;
        }
        .footer {
            background-color: #374151;
            color: #9ca3af;
            text-align: center;
            padding: 30px 20px;
            font-size: 14px;
        }
        .footer a {
            color: #d1d5db;
            text-decoration: none;
        }
        .expiry-notice {
            text-align: center;
            color: #6b7280;
            font-size: 12px;
            margin-top: 20px;
            font-style: italic;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🔐 Verify Your Email</h1>
            <p>Just one more step to get started</p>
        </div>
        
        <div class="content">
            <div class="greeting">
                Hello {{ $user->first_name ?? 'there' }}! 👋
            </div>
            
            <div class="message">
                Thanks for joining SureFeedback! To complete your account setup and ensure the security of your account, please verify your email address.
            </div>
            
            <div class="verification-box">
                <div class="verification-icon">✉️</div>
                <div class="verification-title">Verify Your Email Address</div>
                <div class="verification-text">
                    Click the button below to verify your email address and activate your account.
                </div>
                <div class="cta">
                    <a href="{{ $verificationUrl }}" class="btn">Verify Email Address</a>
                </div>
                <div class="expiry-notice">
                    This verification link will expire in 24 hours
                </div>
            </div>
            
            <div class="alternative">
                <div class="alternative-title">Can't click the button?</div>
                <div class="alternative-text">
                    Copy and paste this link into your browser:
                </div>
                <div class="token-box">{{ $verificationUrl }}</div>
            </div>
            
            <div class="security-notice">
                <div class="security-title">🛡️ Security Notice</div>
                <div class="security-text">
                    If you didn't create an account with SureFeedback, please ignore this email. Your email address will not be added to our system.
                </div>
            </div>
        </div>
        
        <div class="footer">
            <div>
                <strong>SureFeedback Team</strong><br>
                Secure feedback management platform
            </div>
            
            <div style="margin-top: 20px;">
                Questions? Contact us at <a href="{{ $supportUrl }}">support</a> or reply to this email.
            </div>
        </div>
    </div>
</body>
</html>
