<template>
  <Tooltip>
    <template #reference>
      <div
        class="bar ph-bg-gray-300 ph-rounded-full ph-relative ph-overflow-hidden"
        style="height: 4px"
      >
        <div
          class="ph-absolute ph-h-full ph-top-0 ph-left-0"
          :class="commentColor"
          :style="{width: percentage + '%'}"
        ></div>
      </div>
    </template>
    {{ sprintf( __( '%1d of %2d Pages Approved', 'project-huddle'), approved, total) }}
  </Tooltip>
</template>

<script>
import Website from "@models/Website";
import Page from "@models/Page";
import Tooltip from "@app/components/ui/shared/Tooltip";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.pages.pageProgressBar",
  components: {
    Tooltip
  },
  computed: {
    status() {
      return Page.getters("approvalCount");
    },
    total() {
      return this?.status?.total || 0;
    },
    approved() {
      return this?.status?.approved || 0;
    },
    percentage() {
      return this.total ? (this.approved / this.total) * 100 : 0;
    },
    allResolved() {
      return this.percentage == 100;
    },
    commentColor() {
      if (this.allResolved) {
        return "ph-bg-green-500";
      }
      return "ph-bg-primary";
    }
  }
});
</script>