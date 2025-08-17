<template>
  <Layout>
    <template #title>{{__('Your Dashboard is ready!', 'project-huddle')}}</template>
    <div class="ph-p-8 ph-bg-gray-100 ph-rounded ph-mb-8">
      <div class="ph-font-bold ph-text-xl ph-mb-3">{{__('Connect on Facebook', 'project-huddle')}}</div>
      <p
        class="ph-text-gray-600"
      >{{__("Join our community of like-minded freelancers and agency owners.", 'project-huddle')}}</p>
      <div class="ph-mt-4">
        <a
          href="https://www.facebook.com/groups/328868794671888/"
          target="_blank"
          class="button button-primary button-large ph-mb-1"
        >
          <span class="ph-flex ph-items-center">
            <span class="ph-w-6 ph-flex ph-items-center ph-justify-start">
              <!-- prettyhtml-ignore -->
              <svg class="ph-w-5" vector-effect="non-scaling-stroke" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
          </svg>
            </span>
            {{__('Join the Facebook community!', 'project-huddle')}}
          </span>
        </a>
      </div>
    </div>

    <div class="ph-grid sm:ph-grid-cols-2 ph-gap-3">
      <div>
        <div class="ph-font-bold ph-text-lg ph-mb-2">{{__('Connect', 'project-huddle')}}</div>
        <a
          href="https://twitter.com/surefeedback"
          target="_blank"
          class="ph-text-admin hover:ph-underline ph-flex ph-items-center"
        >
          <div class="ph-w-6 ph-flex ph-items-center ph-justify-start">
            <!-- prettyhtml-ignore -->
            <svg class="ph-w-4" vector-effect="non-scaling-stroke" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path
  d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"
/>
          </svg>
          </div>
          {{__('Twitter', 'project-huddle')}}
        </a>
        <a
          href="https://surefeedback.com/blog"
          target="_blank"
          class="ph-text-admin hover:ph-underline ph-flex ph-items-center"
        >
          <div class="ph-w-6 ph-flex ph-items-center ph-justify-start">
            <!-- prettyhtml-ignore -->
            <svg class="ph-w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /><path d="M2 2l7.586 7.586" /><circle cx="11" cy="11" r="2" /></svg>
          </div>
          {{__('Blog', 'project-huddle')}}
        </a>
      </div>
      <div>
        <div class="ph-font-bold ph-text-lg ph-mb-2">{{__('Resources', 'project-huddle')}}</div>
        <ul>
          <li>
            <a
              class="ph-text-admin hover:ph-underline"
              target="_blank"
              href="https://surefeedback.com/docs/"
            >{{__('Help Docs', 'project-huddle')}}</a>
          </li>
          <li>
            <a
              class="ph-text-admin hover:ph-underline"
              target="_blank"
              href="https://developer.projecthuddle.com"
            >{{__('Develper Docs', 'project-huddle')}}</a>
          </li>
          <li>
            <a
              class="ph-text-admin hover:ph-underline"
              target="_blank"
              href="https://api.projecthuddle.com"
            >{{__('REST API Docs', 'project-huddle')}}</a>
          </li>
        </ul>
      </div>
    </div>

    <template #footer-before>
      <div
        class="ph-text-center ph-text-sm ph-text-gray-500 ph-mb-4 ph-uppercase ph-font-medium"
      >{{ __('Next Steps', 'project-huddle') }}</div>
    </template>
    <template #footer>
      <div class="ph-w-full ph-flex ph-items-stretch ph-justify-between">
        <div class="sm:ph-w-1/2 ph-mx-1">
          <a
            :href="website"
            class="button button-primary button-hero ph-w-full ph-text-center"
          >{{__('New Website Project', 'project-huddle')}}</a>
        </div>
        <div class="sm:ph-w-1/2 ph-mx-2">
          <a
            :href="mockup"
            class="button button-primary button-hero ph-w-full ph-text-center"
          >{{__('New Mockup Project', 'project-huddle')}}</a>
        </div>
      </div>
    </template>
  </Layout>
</template>

<script>
import Layout from "../layout/Content";

export default {
  components: {
    Layout
  },

  mounted() {
    jQuery.ajax({
      url: ajaxurl,
      method: "POST",
      data: {
        _ajax_nonce: phData.nonce,
        action: "ph_setup_complete"
      }
    });
  },

  computed: {
    mockup() {
      return phData.new_mockup_link;
    },
    website() {
      return phData.new_website_link;
    }
  }
};
</script>