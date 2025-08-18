window.wpApiSettings = {
    root: "{{ config('app.url') }}/api/",
    nonce: "{{ csrf_token() }}",
    versionString: "wp/v2/",
    namespace: "projecthuddle/v1",
    schema: {
        namespace: "projecthuddle/v1",
        routes: {
            "/projecthuddle/v1/comments": {
                endpoints: [
                    {
                        methods: ["GET"],
                        args: {
                            context: { default: "view" },
                            page: { default: 1 },
                            per_page: { default: 10 },
                            search: { default: "" },
                            thread_id: { type: "string" },
                            site_id: { type: "string" },
                            status: { type: "string" }
                        }
                    },
                    {
                        methods: ["POST"],
                        args: {
                            thread_id: { type: "string", required: true },
                            content: { type: "string", required: true },
                            user_id: { type: "string", required: true },
                            site_id: { type: "string", required: true },
                            type: { type: "string", default: "" },
                            page_url: { type: "string", default: "" },
                            page_title: { type: "string", default: "" },
                            element_anchor: { type: "object", default: {} },
                            browser_info: { type: "object", default: {} },
                            device_info: { type: "object", default: {} },
                            metadata: { type: "object", default: {} }
                        }
                    }
                ]
            },
            "/projecthuddle/v1/website-thread": {
                endpoints: [
                    {
                        methods: ["GET"],
                        args: {
                            context: { default: "view" },
                            page: { default: 1 },
                            per_page: { default: 10 },
                            search: { default: "" },
                            site_id: { type: "string" },
                            page_url: { type: "string" },
                            status: { type: "string" }
                        }
                    },
                    {
                        methods: ["POST"],
                        args: {
                            site_id: { type: "string", required: true },
                            user_id: { type: "string", required: true },
                            page_url: { type: "string", required: true },
                            page_title: { type: "string", default: "" },
                            element_selector: { type: "string", default: "" },
                            element_xpath: { type: "string", default: "" },
                            position_x: { type: "number", default: 0 },
                            position_y: { type: "number", default: 0 },
                            status: { type: "string", default: "active" },
                            priority: { type: "string", default: "medium" },
                            metadata: { type: "object", default: {} }
                        }
                    }
                ]
            },
            "/projecthuddle/v1/website": {
                endpoints: [
                    {
                        methods: ["GET"],
                        args: {
                            context: { default: "view" },
                            page: { default: 1 },
                            per_page: { default: 10 },
                            search: { default: "" },
                            user_id: { type: "string" },
                            organization_id: { type: "string" },
                            status: { type: "string" }
                        }
                    },
                    {
                        methods: ["POST"],
                        args: {
                            name: { type: "string", required: true },
                            url: { type: "string", required: true },
                            user_id: { type: "string", required: true },
                            organization_id: { type: "string", default: "" },
                            settings: { type: "object", default: {} },
                            metadata: { type: "object", default: {} },
                            status: { type: "string", default: "active" }
                        }
                    }
                ]
            }
        }
    },
    ajaxurl: "{{ config('app.url') }}/wp-admin/admin-ajax.php"
};
