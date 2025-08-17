<template>
  <div class="ph-comment-item-details ph-flex ph-items-center ph--mx-2 ph-text-gray-500">
    <Tooltip @click.native="navigate" class="ph-cursor-pointer ph-p-2">
      <template #reference>
        <a :href="thread.link" @click.prevent="navigate" aria-label="View comment location">
          <feather v-if="isOnPage" type="map-pin" size="12" stroke-width="2" />
          <feather v-else type="external-link" size="12" stroke-width="2" />
        </a>
      </template>

      <span class="ph-flex ph-items-center">
        {{ __('View Location', 'project-huddle' ) }}
        <feather size="10" type="arrow-right" stroke-width="2" />
      </span>
    </Tooltip>

    <Tooltip @click.native="screenshot" class="ph-cursor-pointer ph-p-2" v-if="thread.screenshot">
      <template #reference>
        <feather type="image" size="12" stroke-width="2" />
      </template>
      <span class="ph-flex ph-items-center">{{ __('View Screenshot', 'project-huddle' ) }}</span>
    </Tooltip>

    <Tooltip class="ph-cursor-pointer ph-p-2">
      <feather slot="reference" type="monitor" size="12" stroke-width="2" />
      {{ thread.browser }} {{ thread.browserVersion }}
      <br />
      {{ thread.browserOS }}
    </Tooltip>

    <Tooltip class="ph-cursor-pointer ph-p-2">
      <feather slot="reference" type="maximize" size="12" stroke-width="2" />
      {{ thread.resX }} x {{ thread.resY }}
    </Tooltip>

    <Tooltip @click.native="navigate" class="ph-cursor-pointer ph-p-2">
      <feather slot="reference" type="corner-up-left" size="12" stroke-width="2" />
      <span class="ph-flex ph-items-center">
        {{ __('Reply', 'project-huddle' ) }}
        <feather type="arrow-right" size="10" stroke-width="2" />
      </span>
    </Tooltip>
  </div>
</template>

<script>
import Tooltip from "@app/components/ui/shared/Tooltip";
import currentPage from "@app/components/websites/mixins/currentPage";
import navigateThread from "@app/components/websites/mixins/navigateThread";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.threads.threadControls",
  mixins: [currentPage, navigateThread],
  props: {
    thread: Object
  },

  components: {
    Tooltip
  },

  computed: {
    isOnPage() {
      return (
        this?.currentPage?.id &&
        this?.thread?.parent_id == this?.currentPage?.id
      );
    }
  },

  methods: {
    screenshot() {
      this.$store.commit("ui/SET_DIALOG", {
        name: "screenshot",
        model: this.thread
      });
    }
  }
});
</script>
