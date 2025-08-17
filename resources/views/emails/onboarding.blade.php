<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to SureFeedback</title>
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
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            text-align: center;
            padding: 40px 20px;
        }
        .header h1 {
            margin: 0;
            font-size: 32px;
            font-weight: 700;
        }
        .header p {
            margin: 10px 0 0 0;
            font-size: 18px;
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
        .features {
            margin: 30px 0;
        }
        .feature {
            display: flex;
            align-items: center;
            margin-bottom: 20px;
            padding: 15px;
            background-color: #f9fafb;
            border-radius: 6px;
        }
        .feature-icon {
            width: 40px;
            height: 40px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-right: 15px;
            color: white;
            font-weight: bold;
        }
        .feature-text {
            flex: 1;
        }
        .feature-title {
            font-weight: 600;
            color: #374151;
            margin-bottom: 5px;
        }
        .feature-description {
            color: #6b7280;
            font-size: 14px;
        }
        .cta {
            text-align: center;
            margin: 40px 0 30px 0;
        }
        .btn {
            display: inline-block;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
        .help-section {
            background-color: #f9fafb;
            padding: 25px;
            border-radius: 6px;
            margin: 30px 0;
            text-align: center;
        }
        .help-title {
            color: #374151;
            font-weight: 600;
            margin-bottom: 10px;
        }
        .help-text {
            color: #6b7280;
            font-size: 14px;
            margin-bottom: 15px;
        }
        .help-link {
            color: #667eea;
            text-decoration: none;
            font-weight: 600;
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
        .social-links {
            margin: 20px 0;
        }
        .social-links a {
            display: inline-block;
            margin: 0 10px;
            color: #9ca3af;
            text-decoration: none;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Welcome to SureFeedback! 🎉</h1>
            <p>Your feedback management journey starts here</p>
        </div>
        
        <div class="content">
            <div class="greeting">
                Hello {{ $user->first_name ?? 'there' }}! 👋
            </div>
            
            <div class="message">
                Welcome to SureFeedback! We're thrilled to have you on board. You're now part of a community that's revolutionizing how teams collect, manage, and act on feedback.
            </div>
            
            <div class="features">
                <div class="feature">
                    <div class="feature-icon">📍</div>
                    <div class="feature-text">
                        <div class="feature-title">Spatial Comments</div>
                        <div class="feature-description">Pin feedback directly to UI elements with precision positioning</div>
                    </div>
                </div>
                
                <div class="feature">
                    <div class="feature-icon">⚡</div>
                    <div class="feature-text">
                        <div class="feature-title">Real-time Collaboration</div>
                        <div class="feature-description">Work together with live updates and instant notifications</div>
                    </div>
                </div>
                
                <div class="feature">
                    <div class="feature-icon">📊</div>
                    <div class="feature-text">
                        <div class="feature-title">Analytics Dashboard</div>
                        <div class="feature-description">Get insights into feedback patterns and team performance</div>
                    </div>
                </div>
                
                <div class="feature">
                    <div class="feature-icon">🔧</div>
                    <div class="feature-text">
                        <div class="feature-title">Easy Integration</div>
                        <div class="feature-description">Add our widget to your site with just one line of code</div>
                    </div>
                </div>
            </div>
            
            <div class="cta">
                <a href="{{ $dashboardUrl }}" class="btn">Explore Your Dashboard</a>
            </div>
            
            <div class="help-section">
                <div class="help-title">Need help getting started?</div>
                <div class="help-text">
                    Check out our comprehensive guides and tutorials to make the most of SureFeedback.
                </div>
                <a href="{{ $helpUrl }}" class="help-link">Visit Help Center →</a>
            </div>
        </div>
        
        <div class="footer">
            <div>
                <strong>SureFeedback Team</strong><br>
                Building better feedback experiences, one comment at a time.
            </div>
            
            <div class="social-links">
                <a href="#">Twitter</a> |
                <a href="#">LinkedIn</a> |
                <a href="#">GitHub</a>
            </div>
            
            <div>
                Questions? Just reply to this email or visit our <a href="{{ $helpUrl }}">Help Center</a>.<br>
                <a href="{{ $unsubscribeUrl }}">Unsubscribe</a> from these emails.
            </div>
        </div>
    </div>
</body>
</html>
