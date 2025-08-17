<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reset Your SureFeedback Password</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            line-height: 1.6;
            color: #333333;
            margin: 0;
            padding: 0;
            background-color: #f5f5f5;
        }
        .email-wrapper {
            width: 100%;
            padding: 20px;
            background-color: #f5f5f5;
        }
        .email-container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            overflow: hidden;
        }
        .header {
            background-color: #4353FF;
            padding: 40px 32px;
            text-align: center;
            color: white;
        }
        .logo-container {
            margin-bottom: 16px;
        }
        .logo-icon {
            width: 48px;
            height: 48px;
            margin: 0 auto 12px auto;
            display: block;
            background-color: #ffffff;
            border-radius: 8px;
            padding: 4px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        .logo-text {
            font-size: 24px;
            font-weight: 600;
            margin-bottom: 8px;
            color: #ffffff;
            letter-spacing: -0.3px;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
        }
        .logo-fallback {
            display: inline-block;
            width: 48px;
            height: 48px;
            line-height: 40px;
            text-align: center;
            background-color: #ffffff;
            color: #4353FF;
            border-radius: 8px;
            font-weight: 700;
            font-size: 18px;
            margin: 0 auto 12px auto;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        .header-subtitle {
            font-size: 16px;
            color: #ffffff;
            margin: 0;
            font-weight: 400;
            opacity: 0.9;
        }
        .content {
            padding: 40px 32px;
        }
        .greeting {
            font-size: 18px;
            font-weight: 500;
            margin-bottom: 24px;
            color: #333333;
        }
        .message {
            margin-bottom: 28px;
            line-height: 1.6;
            color: #333333;
            font-size: 15px;
        }
        .message p {
            margin-bottom: 16px;
        }
        .reset-button {
            text-align: center;
            margin: 32px 0;
        }
        .button {
            display: inline-block;
            background-color: #4353FF;
            color: #ffffff;
            text-decoration: none;
            padding: 14px 28px;
            border-radius: 4px;
            font-weight: 500;
            font-size: 16px;
            border: 2px solid #4353FF;
            transition: all 0.2s ease;
        }
        .button:hover {
            background-color: #3441cc;
            border-color: #3441cc;
        }
        .security-notice {
            background-color: #f9f9f9;
            border: 1px solid #e0e0e0;
            border-radius: 6px;
            padding: 24px;
            margin: 32px 0;
        }
        .security-notice h4 {
            margin: 0 0 16px 0;
            color: #333333;
            font-size: 16px;
            font-weight: 600;
        }
        .security-notice p {
            margin: 0 0 12px 0;
            color: #666666;
            font-size: 14px;
            line-height: 1.5;
        }
        .security-notice p:last-child {
            margin-bottom: 0;
        }
        .link-fallback {
            word-break: break-all;
            color: #333333;
            font-size: 13px;
            background-color: #f9f9f9;
            padding: 12px;
            border-radius: 4px;
            border: 1px solid #e0e0e0;
            margin-top: 8px;
        }
        .footer {
            background-color: #f9f9f9;
            padding: 32px;
            border-top: 1px solid #e0e0e0;
        }
        .footer h4 {
            margin: 0 0 16px 0;
            color: #333333;
            font-size: 16px;
            font-weight: 600;
        }
        .footer p {
            margin: 8px 0;
            color: #666666;
            font-size: 14px;
            line-height: 1.5;
        }
        .support-info {
            margin-top: 24px;
            padding-top: 24px;
            border-top: 1px solid #e0e0e0;
            font-size: 13px;
            color: #999999;
        }
        .support-info a {
            color: #333333;
            text-decoration: underline;
        }
        .divider {
            height: 1px;
            background-color: #e0e0e0;
            margin: 24px 0;
        }
        @media (max-width: 640px) {
            .email-wrapper {
                padding: 12px;
            }
            .content {
                padding: 24px 20px;
            }
            .header {
                padding: 24px 20px;
            }
            .footer {
                padding: 24px 20px;
            }
            .logo-text {
                font-size: 20px;
            }
        }
    </style>
</head>
<body>
    <div class="email-wrapper">
        <div class="email-container">
            <div class="header">
                <div class="logo-container">
                    @if(file_exists(public_path('resources/assets/image/cropped-projecthuddle-favicon-1-192x192.png')))
                        <img src="{{ asset('resources/assets/image/cropped-projecthuddle-favicon-1-192x192.png') }}" alt="SureFeedback" class="logo-icon" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-block';">
                        <div class="logo-fallback" style="display: none;">SF</div>
                    @else
                        <div class="logo-fallback">SF</div>
                    @endif
                    <div class="logo-text">SureFeedback</div>
                </div>
                <p class="header-subtitle">Password Reset Request</p>
            </div>

            <div class="content">
                <div class="greeting">
                    Hello {{ $user->first_name ?? 'there' }},
                </div>

                <div class="message">
                    <p>We received a request to reset the password for your SureFeedback account associated with <strong>{{ $user->email }}</strong>.</p>
                    
                    <p>To reset your password, please click the button below. This link will expire in <strong>{{ $expiresIn }}</strong> for security purposes.</p>
                </div>

                <div class="reset-button">
                    <a href="{{ $resetUrl }}" class="button">Reset Password</a>
                </div>

                <div class="security-notice">
                    <h4>Important Security Information</h4>
                    <p>• This reset link expires in {{ $expiresIn }}</p>
                    <p>• The link can only be used once</p>
                    <p>• If you did not request this reset, please ignore this email</p>
                    <p>• Never share this email or reset link with anyone</p>
                </div>

                <div class="divider"></div>

                <div class="message">
                    <p style="color: #666666; font-size: 14px;">
                        <strong>Button not working?</strong> Copy and paste this link into your browser:
                    </p>
                    <div class="link-fallback">{{ $resetUrl }}</div>
                </div>
            </div>

            <div class="footer">
                <h4>Why did I receive this email?</h4>
                <p>This email was sent because a password reset was requested for your SureFeedback account. If you did not make this request, you can safely ignore this email and your account will remain secure.</p>
                
                <div class="support-info">
                    <p>Questions? Contact our support team at <a href="mailto:support@surefeedback.com">support@surefeedback.com</a></p>
                    <p>&copy; {{ date('Y') }} SureFeedback. All rights reserved.</p>
                </div>
            </div>
        </div>
    </div>
</body>
</html>