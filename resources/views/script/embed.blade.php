<div class="code-snippet">
    <pre><code>
&lt;script&gt;
    (function() {
        var script = document.createElement('script');
        script.src = '{{ $baseUrl }}/js/widget-loader.js';
        script.setAttribute('data-token', '{{ $token }}');
        script.setAttribute('data-base-url', '{{ $baseUrl }}');
        script.async = true;
        document.head.appendChild(script);
    })();
&lt;/script&gt;
    </code></pre>
</div>
