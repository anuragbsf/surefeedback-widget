<template>
  <div v-if="image.approved">
    <Tooltip>
      <template #reference>
        <Badge type="success">
          <!-- prettyhtml-ignore -->
          <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="ph-mr-1">
            <polyline points="20 6 9 17 4 12" />
        </svg>
          {{ __('Approved', 'project-huddle') }}
        </Badge>
      </template>
      {{ approvalText(image) }}
    </Tooltip>
  </div>
</template>

<script>
import Badge from "@app/components/ui/shared/Badge";
import Tooltip from "@app/components/ui/shared/Tooltip";
import time from "@app/mixins/time";
import approvalText from "@app/components/mockups/mixins/approval-text-method";
import _get from "lodash.get";

export default {
  mixins: [time, approvalText],
  components: {
    Tooltip,
    Badge
  },
  props: {
    image: Object
  }
};
</script>