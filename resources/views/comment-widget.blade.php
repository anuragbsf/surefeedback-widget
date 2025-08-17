<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Comment Widget</title>
    <style>
        body, html {
            margin: 0;
            padding: 0;
            font-family: Arial, sans-serif;
            height: 100%;
        }
        
        #comment-widget-app {
            height: 100%;
        }
    </style>
</head>
<body>
    <div id="comment-widget-app"></div>
    @vite(['resources/js/comment-widget-app.js'])
</body>
</html>
