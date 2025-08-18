<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="robots" content="noindex, nofollow">
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0">
    <title>SureFeedback Widget</title>
</head>
<body>
    <div class="project-huddle-iframe"></div>
    
    <!-- Load Vue.js application -->
    <script>
        // Configuration following WordPress PH_Settings pattern
        window.PH_Settings = {
            "debug": {{ request('debug', 'false') === 'true' ? 'true' : 'false' }},
            "home_url": "{{ config('app.url') }}",
            "screenshots": true,
            "screenshot_quality": 0.1,
            "comments_per_page": 10,
            "options": {
                "auto_close": true,
                "require_terms": false,
                "approval_type": false
            },
            "simple_toolbar": false,
            "comments_access": false,
            "get_comments_status_access": false,
            "comments_status_role_access": false,
            "comments_status_access": false,
            "comment_status_names": {
                "active": "Active",
                "in_progress": "In Progress", 
                "in_review": "In Review",
                "resolved": "Resolved"
            },
            "comment_status_colors": {
                "active": "#4353ff",
                "in_progress": "#ffc107",
                "in_review": "#ff9800", 
                "resolved": "#48bb78"
            },
            "private_comment_access": false,
            "ph_check_private_comment_access": false,
            "login_without_password": true,
            "site_id": "{{ $site->id }}",
            "api_key": "{{ $site->api_key }}",
            "current_user": {
                "name": "{{ request('ph_user_name', '') }}",
                "email": "{{ request('ph_user_email', '') }}"
            }
        };

        window.wpApiSettings = {
            "root": "{{ config('app.url') }}/wp-json/",
            "nonce": "laravel-nonce",
            "versionString": "projecthuddle/v1/"
        };
    </script>
    
    <!-- Load compiled CSS -->
    <link rel="stylesheet" href="{{ asset('resources/css/dist/ph-website-comments.css') }}">
    
    <!-- Load compiled JavaScript -->
    <script src="{{ asset('resources/js/dist/ph-website-comments.js') }}"></script>
</body>
</html>
