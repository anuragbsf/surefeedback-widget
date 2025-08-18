<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Site;
use Illuminate\Support\Facades\View;

class WidgetController extends Controller
{
    /**
     * Generate widget script following single-website-script.php pattern
     */
    public function script(Request $request)
    {
        // Get parameters following WordPress pattern
        $apiKey = $request->query('api_key');
        $username = $request->query('ph_user_name', '');
        $email = $request->query('ph_user_email', '');
        $signature = $request->query('ph_signature', '');
        $token = $request->query('ph_access_token', '');

        if (!$apiKey) {
            return response('console.error("SureFeedback: API key is required");', 200)
                ->header('Content-Type', 'text/javascript')
                ->header('Access-Control-Allow-Origin', '*');
        }

        // Find site by API key
        $site = Site::where('api_key', $apiKey)->first();
        if (!$site) {
            return response('console.error("SureFeedback: Invalid API key");', 200)
                ->header('Content-Type', 'text/javascript')
                ->header('Access-Control-Allow-Origin', '*');
        }

        // Set CORS headers following WordPress pattern
        $headers = [
            'Content-Type' => 'text/javascript',
            'Access-Control-Allow-Origin' => '*',
        ];

        try {
            // Use WebsiteScriptController pattern
            $scriptOutput = $this->generateWebsiteScript($site, $username, $email, $signature, $token);
            return response($scriptOutput, 200, $headers);
        } catch (\Exception $e) {
            return response('console.error("SureFeedback: ' . addslashes($e->getMessage()) . '");', 200, $headers);
        }
    }

    /**
     * Generate website script following WebsiteScriptController::printScript() pattern
     */
    private function generateWebsiteScript($site, $username, $email, $signature, $token)
    {
        $baseUrl = config('app.url');
        
        // Get iframe container following getData() pattern
        $container = $this->getIframeContainer();
        
        // Create PH_Website object following WordPress pattern
        $phWebsiteData = [
            "container" => $container,
            "origin" => $baseUrl,
            "query_vars" => request()->has('ph_query_vars') ? (bool) request('ph_query_vars') : false,
            'signature' => request('ph_signature', ''),
        ];

        // Get enabled pages status (simplified for Laravel)
        $enabledStatus = 0; // Default to allow all pages
        $enabledUrls = [];
        $blockAll = false;

        ob_start();
        ?>
        // SureFeedback Widget Script - Following Project Huddle Pattern
        
        const blockAll = <?php echo $blockAll ? 'true' : 'false'; ?>;
        const enabledUrls = <?php echo json_encode($enabledUrls); ?>;

        // Normalize the current URL: strip query parameters and enforce HTTPS
        const currentUrl = window.location.href.split('?')[0].toLowerCase();
        const normalizedUrl = currentUrl.replace(/^http:/, 'https:');
        console.log('Current URL:', normalizedUrl);

        if (blockAll) {
            console.log('Script blocked: access is enabled but no pages are selected.');
        } else {
            // Check if the normalized current URL matches any enabled URLs
            const isEnabled = Object.keys(enabledUrls).length === 0 || Object.keys(enabledUrls).some(enabledUrl => {
                return normalizedUrl === enabledUrl.toLowerCase() ||
                    normalizedUrl.startsWith(enabledUrl.toLowerCase() + '/');
            });

            if (isEnabled) {
                var PH_Website = <?php echo json_encode($phWebsiteData); ?>;

                // Comment scroll
                var queryString = window.location.search;
                var urlParams = new URLSearchParams(queryString);
                var comment_id = urlParams.get("ph_comment");
                PH_Website.comment_scroll = comment_id || 0;

                // Remove query vars
                var parsed = new URL(window.location);
                parsed.search = parsed.search.replace(
                    /&?ph_access_token=([^&]$|[^&]*)/i,
                    ""
                );
                parsed.search = parsed.search.replace(/&?ph_comment=([^&]$|[^&]*)/i, "");
                window.history.replaceState({}, window.title, parsed.toString());

                var head = document.getElementsByTagName('head')[0];
                var cssnode = document.createElement('link');

                PH_Website.isSSO = true;

                // Add CSS following WordPress pattern
                cssnode.type = 'text/css';
                cssnode.rel = 'stylesheet';
                cssnode.href = '<?php echo asset('resources/css/dist/ph-website-comments-parent.css'); ?>?v=<?php echo config('app.version', '1.0.0'); ?>';
                head.appendChild(cssnode);

                // Add custom styles
                var css = '<?php echo addslashes($this->getParentWebsiteStyles()); ?>',
                    head = document.head || document.getElementsByTagName('head')[0],
                    style = document.createElement('style');

                style.type = 'text/css';
                if (style.styleSheet){
                    style.styleSheet.cssText = css;
                } else {
                    style.appendChild(document.createTextNode(css));
                }
                head.appendChild(style);

                // Load html2canvas dependency
                (function(d, s, id){
                    var js, fjs = d.getElementsByTagName(s)[0];
                    if (d.getElementById(id)){ return; }
                    js = d.createElement(s); js.id = id;
                    js.src = "//cdn.jsdelivr.net/npm/html2canvas@1.0.0-rc.5/dist/html2canvas.min.js";
                    fjs.parentNode.insertBefore(js, fjs);
                }(document, 'script', 'ph-html2canvas'));

                // Load iframe creator following WordPress pattern
                <?php echo $this->getIframeCreatorScript(); ?>
            } else {
                console.log(`Script not enabled for ${normalizedUrl}.`);
            }
        }
        <?php
        return ob_get_clean();
    }

    /**
     * Get iframe container following ph-website-iframe.php template
     */
    private function getIframeContainer()
    {
        ob_start();
        ?><!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="robots" content="noindex, nofollow">
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0">
</head>
<body>
    <div class="project-huddle-iframe"></div>
</body>
</html><?php
        return ob_get_clean();
    }

    /**
     * Get iframe creator script content
     */
    private function getIframeCreatorScript()
    {
        $scriptPath = base_path('ph-website-comments/assets/js/ph-iframe-creator.js');
        if (file_exists($scriptPath)) {
            return file_get_contents($scriptPath);
        }
        
        // Fallback iframe creator script
        return '
        /**
         * Create iframe container
         */
        var iframe = document.createElement("iframe");
        
        // set iframe container style and attributes
        iframe.setAttribute("id", "_PH_frame");
        iframe.setAttribute("name", "_PH_frame");
        iframe.setAttribute("style", "display: none;");
        iframe.setAttribute("data-html2canvas-ignore", true);
        
        // add to iframe container to document
        document.body.appendChild(iframe);
        
        // add subframe to iframe
        var doc = iframe.contentWindow.document;
        doc.open();
        doc.write(PH_Website.container);
        doc.close();
        
        // Avoid webkit bug which scrolls infinite to the top margin of the iframe
        iframe.contentWindow.scroll(0,0);
        ';
    }

    /**
     * Get parent website styles
     */
    private function getParentWebsiteStyles()
    {
        // Return basic styles for now - this would typically come from options
        return '';
    }

    /**
     * Serve iframe content following ph-website-iframe.php pattern
     */
    public function iframe(Request $request)
    {
        $apiKey = $request->query('api_key');
        
        if (!$apiKey) {
            return response('Invalid API key', 403);
        }

        $site = Site::where('api_key', $apiKey)->first();
        if (!$site) {
            return response('Site not found', 404);
        }

        // Return the iframe template following WordPress pattern
        return view('widget.iframe', compact('site'));
    }

    /**
     * Serve widget CSS
     */
    public function css(Request $request)
    {
        $cssPath = public_path('resources/css/dist/ph-website-comments-parent.css');
        
        if (!file_exists($cssPath)) {
            return response('/* CSS file not found */', 404)
                ->header('Content-Type', 'text/css');
        }

        $css = file_get_contents($cssPath);
        return response($css, 200)->header('Content-Type', 'text/css');
    }
}
