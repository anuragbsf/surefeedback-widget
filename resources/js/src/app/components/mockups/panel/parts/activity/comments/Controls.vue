<template>
  <div class="ph-comment-item-details ph-flex ph-items-center ph--mx-2 ph-text-gray-500">
    <template v-if="type == 'thread'">
      <Tooltip class="ph-cursor-pointer ph-p-2" @click.native="navigate">
        <template #reference>
          <a :href="up.link" @click.prevent="navigate" aria-label="View comment location">
            <feather type="map-pin" size="12" stroke-width="2" />
          </a>
        </template>

        <span class="ph-flex ph-items-center">
          {{ __('View Location', 'project-huddle' ) }}
          <feather size="10" type="arrow-right" stroke-width="2" />
        </span>
      </Tooltip>
    </template>
  </div>
</template>

<script>
import Tooltip from "@app/components/ui/shared/Tooltip";
import Thread from "@models/MockupThread";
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
        case "ph-project":
          return "page";
          break;
        case "ph_comment_location":
          return "thread";
          break;
      }
    }
  },
  methods: {
    screenshot() {
      this.$store.commit("ui/SET_DIALOG", {
        name: "image",
        model: this.image
      });
    }
  }
});
</script>
