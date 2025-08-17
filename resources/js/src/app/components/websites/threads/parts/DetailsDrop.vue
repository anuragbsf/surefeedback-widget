<template>
  <Dropdown placement="bottom-right" :open.sync="open" classes="ph-p-6 ph-py-4">
    <template v-slot:trigger>
      <div class="ph-tooltip-wrap bottom">
        <div class="ph-icon ph-text-gray-600">
          <!--prettyhtml-ignore-->
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-more-horizontal">
            <circle cx="12" cy="12" r="1" />
            <circle cx="19" cy="12" r="1" />
            <circle cx="5" cy="12" r="1" />
          </svg>
        </div>

        <div class="ph-tooltip">{{ __('Details', 'project-huddle') }}</div>
      </div>
    </template>

    <!-- browser -->
    <DropdownItem class="ph-tech-detail-browser" v-if="thread.browser">
      <i class="icon-code ph-mr-2 ph-w-4 ph-text-gray-500">
        <!--prettyhtml-ignore-->
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-code">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      </i>
      {{ thread.browser }} {{ thread.browserVersion}}
    </DropdownItem>
    <!-- browser -->

    <!-- resolution -->
    <DropdownItem class="ph-tech-detail-resolution" v-if="thread.resX && thread.resY">
      <span class="ph-detail-icon ph-mr-2 ph-w-4 ph-text-gray-500">
        <i class="icon-resolution">
          <!--prettyhtml-ignore-->
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-maximize">
            <path
  d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"
/>
          </svg>
        </i>
      </span>
      {{ thread.resX }} x {{ thread.resY }}
    </DropdownItem>
    <!-- resolution -->

    <!-- OS -->
    <DropdownItem class="ph-tech-detail-os" v-if="thread.resX && thread.resY && thread.browserOS">
      <i class="icon-phone ph-mr-2 ph-w-4 ph-text-gray-500" v-if="thread.resX < 780">
        <!--prettyhtml-ignore-->
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-smartphone">
          <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
          <line x1="12" y1="18" x2="12" y2="18" />
        </svg>
      </i>

      <i
        class="icon-tablet ph-mr-2 ph-w-4 ph-text-gray-500"
        v-else-if="thread.resX >= 480 && thread.resX < 779"
      >
        <!--prettyhtml-ignore-->
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-tablet">
          <rect x="4" y="2" width="16" height="20" rx="2" ry="2" transform="rotate(180 12 12)" />
          <line x1="12" y1="18" x2="12" y2="18" />
        </svg>
      </i>
      <i v-else class="ion-android-desktop ph-mr-2 ph-w-4 ph-text-gray-500">
        <!--prettyhtml-ignore-->
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      </i>
      {{ thread.browserOS }}
    </DropdownItem>
    <!-- OS -->

    <!-- <DropdownItem
      class="ph-tech-details-screenshot"
      v-if="thread.screenshot"
      @click.native="pre_screenshot"
    >
      <i class="icon-info ph-mr-2 ph-w-4 ph-text-gray-500"> 
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="12" height="12"> 
          <path d="M19,2H5A3,3,0,0,0,2,5V19a3,3,0,0,0,3,3H19a2.81,2.81,0,0,0,.49-.05l.3-.07.07,0h0l.05,0,.37-.14.13-.07c.1-.06.21-.11.31-.18a3.79,3.79,0,0,0,.38-.32l.07-.09a2.69,2.69,0,0,0,.27-.32l.09-.13a2.31,2.31,0,0,0,.18-.35,1,1,0,0,0,.07-.15c.05-.12.08-.25.12-.38l0-.15A2.6,2.6,0,0,0,22,19V5A3,3,0,0,0,19,2ZM5,20a1,1,0,0,1-1-1V14.69l3.29-3.3h0a1,1,0,0,1,1.42,0L17.31,20Zm15-1a1,1,0,0,1-.07.36,1,1,0,0,1-.08.14.94.94,0,0,1-.09.12l-5.35-5.35.88-.88a1,1,0,0,1,1.42,0h0L20,16.69Zm0-5.14L18.12,12a3.08,3.08,0,0,0-4.24,0l-.88.88L10.12,10a3.08,3.08,0,0,0-4.24,0L4,11.86V5A1,1,0,0,1,5,4H19a1,1,0,0,1,1,1ZM13.5,6A1.5,1.5,0,1,0,15,7.5,1.5,1.5,0,0,0,13.5,6Z" /></svg>
      </i>
      {{__('Screenshot', 'project-huddle')}}
    </DropdownItem>  -->

    <DropdownItem
      class="ph-tech-details-screenshot"
      @click.native="re_screenshot"
    >
      <i class="icon-info ph-mr-2 ph-w-4 ph-text-gray-500">
        <!--prettyhtml-ignore-->
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="12" height="12">
          <!--prettyhtml-ignore-->
          <path d="M19,2H5A3,3,0,0,0,2,5V19a3,3,0,0,0,3,3H19a2.81,2.81,0,0,0,.49-.05l.3-.07.07,0h0l.05,0,.37-.14.13-.07c.1-.06.21-.11.31-.18a3.79,3.79,0,0,0,.38-.32l.07-.09a2.69,2.69,0,0,0,.27-.32l.09-.13a2.31,2.31,0,0,0,.18-.35,1,1,0,0,0,.07-.15c.05-.12.08-.25.12-.38l0-.15A2.6,2.6,0,0,0,22,19V5A3,3,0,0,0,19,2ZM5,20a1,1,0,0,1-1-1V14.69l3.29-3.3h0a1,1,0,0,1,1.42,0L17.31,20Zm15-1a1,1,0,0,1-.07.36,1,1,0,0,1-.08.14.94.94,0,0,1-.09.12l-5.35-5.35.88-.88a1,1,0,0,1,1.42,0h0L20,16.69Zm0-5.14L18.12,12a3.08,3.08,0,0,0-4.24,0l-.88.88L10.12,10a3.08,3.08,0,0,0-4.24,0L4,11.86V5A1,1,0,0,1,5,4H19a1,1,0,0,1,1,1ZM13.5,6A1.5,1.5,0,1,0,15,7.5,1.5,1.5,0,0,0,13.5,6Z" /></svg>
      </i>
      {{__('Screenshot', 'project-huddle')}}
    </DropdownItem>

    <!-- Additional Info Popup -->
    <DropdownItem class="ph-tech-detail-info" @click.native="details">
      <i class="icon-info ph-mr-2 ph-w-4 ph-text-gray-500">
        <!--prettyhtml-ignore-->
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-info">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12" y2="8" />
        </svg>
      </i>
      {{__('Additional Info', 'project-huddle')}}
    </DropdownItem>
    <!-- Additional Info Popup -->

    <DropdownItem class="ph-tech-detail-link" @click.native="copy" v-if="thread.link">
      <span class="ph-detail-icon ph-mr-2 ph-w-4 ph-text-gray-500">
        <i class="ph-icon ph-link-icon">
          <!--prettyhtml-ignore-->
          <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-link-2">
            <path d="M15 7h3a5 5 0 0 1 5 5 5 5 0 0 1-5 5h-3m-6 0H6a5 5 0 0 1-5-5 5 5 0 0 1 5-5h3" />
            <line x1="8" y1="12" x2="16" y2="12" />
          </svg>
        </i>
      </span>
      {{__('Copy Share Link', 'project-huddle')}}
    </DropdownItem>

    <DropdownItem
      class="ph-tech-detail-trash ph-text-red-600 ph-pt-3 ph-mt-2 ph-border-t ph-border-gray-200"
      @click.native="$emit('trash')"
    >
      <span class="ph-detail-icon ph-mr-2 ph-w-4 ph-text-red-500">
        <i class="ph-icon ph-trash-icon">
          <!--prettyhtml-ignore-->
          <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-trash">
            <polyline points="3 6 5 6 21 6" /> <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
        </i>
      </span>
      {{__('Trash', 'project-huddle')}}
    </DropdownItem>
  </Dropdown>
</template>

<script>
import Dropdown from "@app/components/ui/shared/Dropdown";
import DropdownItem from "@app/components/ui/shared/DropdownItem";
import screenshot from "@app/utility/screenshot";

// component registration
let { registerComponent } = ph.components;

export default registerComponent({
  name: "thread.detailsDrop",
  props: {
    thread: Object,
    position: String,
    direction: String
  },

  data() {
    return {
      open: false
    };
  },

  components: {
    Dropdown,
    DropdownItem
  },

  methods: {
    details() {
      this.$store.commit("ui/SET_DIALOG", {
        name: "details",
        model: this.thread
      });
      this.open = false;
    },

    pre_screenshot() {
      this.$store.commit("ui/SET_DIALOG", {
        name: "screenshot",
        model: this.thread
      });
      this.open = false;
    },

    re_screenshot() {
      if (!PH_Settings?.screenshots) {
        console.warn("Screenshots are set to disabled.");
        return false;
      }

      screenshot(this.thread)
        .then((url) => {
          this.$store.dispatch("entities/website-threads/patch", {
            thread: this.thread,
            data: {
              screenshot: url,
            },
          });
          this.thread.$update({ screenshot: url });
        })
        .catch((e) => {
          console.warn(e);
        })
        .finally(() => { 
          this.pre_screenshot();
        });
    },

    copy() {
      this.$store.commit("ui/SET_DIALOG", {
        name: "dialog",
        title: this.__("Copy the link URL", "project-huddle"),
        message: `<textarea id="ph-copy-link" class="ph-bg-gray-200 ph-w-full ph-p-6 ph-text-gray-600 ph-scrollbar-min-darker">${this.thread.link}</textarea>`,
        success: null
      });
      this.open = false;
    }
  }
});
</script>