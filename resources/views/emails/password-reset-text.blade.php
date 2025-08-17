═══════════════════════════════════════════════════════════════
                        SUREFEEDBACK
                    Password Reset Request
═══════════════════════════════════════════════════════════════

Hello {{ $user->first_name ?? 'there' }}! 👋

We received a request to reset the password for your SureFeedback account associated with {{ $user->email }}.

Click this link to reset your password:
{{ $resetUrl }}

This link will expire in {{ $expiresIn }} for security reasons.

═══════════════════════════════════════════════════════════════
 SECURITY NOTICE
═══════════════════════════════════════════════════════════════

• This reset link will expire in {{ $expiresIn }}
• If you didn't request this password reset, please ignore this email
• For security, this link can only be used once
• Never share this email or link with anyone

═══════════════════════════════════════════════════════════════
❓ WHY DID I RECEIVE THIS EMAIL?
═══════════════════════════════════════════════════════════════

This email was sent because someone requested a password reset for your SureFeedback account. If you didn't make this request, you can safely ignore this email - your account remains secure.

Need help? Contact our support team at support@surefeedback.com

© {{ date('Y') }} SureFeedback. All rights reserved.

═══════════════════════════════════════════════════════════════
