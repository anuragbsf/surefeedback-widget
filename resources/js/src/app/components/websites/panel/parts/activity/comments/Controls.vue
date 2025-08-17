<template>
  <div class="ph-comment-item-details ph-flex ph-items-center ph--mx-2 ph-text-gray-500">
    <template v-if="type == 'thread'">
      <Tooltip class="ph-cursor-pointer ph-p-2" @click.native="navigate">
        <template #reference>
          <a :href="up.link" @click.prevent="navigate" aria-label="View comment location">
            <feather v-if="isOnPage" type="map-pin" size="12" stroke-width="2" />
            <feather v-else type="external-link" size="12" stroke-width="2" />
          </a>
        </template>

        <span class="ph-flex ph-items-center">
          {{ __('View Location', 'project-huddle' ) }}
          <feather v-if="isOnPage" size="10" type="arrow-right" stroke-width="2" />
          <feather v-else type="external-link" size="10" stroke-width="2" />
        </span>
      </Tooltip>

      <Tooltip class="ph-cursor-pointer ph-p-2" v-if="up.screenshot" @click.native="screenshot">
        <template #reference>
          <feather type="image" size="12" stroke-width="2" />
        </template>
        {{ __('View Screenshot', 'project-huddle' ) }}
      </Tooltip>
    </template>

    <Tooltip
      v-if="type == 'page' && !isOnPage"
      class="ph-cursor-pointer ph-p-2"
      @click.native="navigate"
    >
      <template #reference>
        <a :href="up.link" @click.prevent="navigate">
          <feather type="external-link" size="12" stroke-width="2" />
        </a>
      </template>
      <span class="ph-flex ph-items-center">
        {{ __('View Page', 'project-huddle' ) }}
        <feather size="10" type="external-link" stroke-width="2" />
      </span>
    </Tooltip>
  </div>
</template>

<script>
import Tooltip from "@app/components/ui/shared/Tooltip";
import Thread from "@models/WebsiteThread";
import comment from "./mixins/comment";

import { get } from "vuex-pathify";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.activity.thread.controls",
  mixins: [comment],
  props: {
    comment: Object
  },
  components: {
    Tooltip
  },
  computed: {
    type() {
      switch (this?.comment?.post_type) {
        case "ph-webpage":
          return "page";
          break;
        case "phw_comment_loc":
          return "thread";
          break;
      }
    }
  },
  methods: {
    screenshot() {
      this.$store.commit("ui/SET_DIALOG", {
        name: "screenshot",
        model: this.up
      });
    }
  }
});
</script>
