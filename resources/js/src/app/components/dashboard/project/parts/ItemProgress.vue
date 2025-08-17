<template>
  <div v-if="project">
    <div
      class="ph-divide-y md:ph-divide-x md:ph-divide-y-0 ph-divide-gray-200 ph-grid ph-grid-cols-1 ph-rounded-lg ph-bg-white ph-overflow-hidden ph-shadow-md md:ph-grid-cols-2"
    >
      <div v-if="project.items_status">
        <div class="ph-px-4 ph-py-5 sm:ph-p-6">
          <dl class="ph-space-y-1">
            <dt
              class="ph-text-base ph-leading-6 ph-font-normal ph-text-gray-900"
            >{{ __('Approval', 'project-huddle') }}</dt>
            <dd class="ph-flex ph-justify-between ph-items-baseline md:ph-block lg:ph-flex">
              <div
                class="ph-flex ph-space-x-2 ph-items-baseline ph-text-2xl ph-leading-8 ph-font-semibold ph-text-gray-500"
              >
                <span class="ph-text-primary">{{ project.items_status.approved }}</span>
                <span class="ph-text-sm ph-leading-5 ph-font-medium">of</span>
                <span>{{ project.items_status.total }}</span>
                <span class="ph-ml-2 ph-text-sm ph-leading-5 ph-font-medium">approved</span>
              </div>
            </dd>
            <div class="ph-pt-1">
              <Progress
                :percentage="project.items_status.approved / project.items_status.total * 100"
                :type="approved ? 'success': 'info'"
              />
            </div>
          </dl>
        </div>
      </div>
      <div v-if="project.resolve_status">
        <div class="ph-px-4 ph-py-5 sm:ph-p-6">
          <dl class="ph-space-y-1">
            <dt
              class="ph-text-base ph-leading-6 ph-font-normal ph-text-gray-900"
            >{{ __('Tasks', 'project-huddle') }}</dt>
            <dd class="ph-mt-1 ph-flex ph-justify-between ph-items-baseline md:ph-block lg:ph-flex">
              <div
                class="ph-flex ph-space-x-2 ph-items-baseline ph-text-2xl ph-leading-8 ph-font-semibold ph-text-primary"
              >
                <span>{{ project.resolve_status.resolved }}</span>
                <span class="ph-text-sm ph-leading-5 ph-font-medium ph-text-gray-500">of</span>
                <span>{{ project.resolve_status.total }}</span>
                <span
                  class="ph-ml-2 ph-text-sm ph-leading-5 ph-font-medium ph-text-gray-500"
                >resolved</span>
              </div>
            </dd>
            <div class="ph-pt-1">
              <Progress
                :percentage="project.resolve_status.approved / project.resolve_status.total * 100"
                :type="resolved ? 'success': 'info'"
              />
            </div>
          </dl>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Progress from "@app/components/ui/shared/Progress.vue";

export default {
  components: {
    Progress
  },
  props: {
    project: Object
  },
  computed: {
    approved() {
      return (
        this.project?.items_status?.total &&
        this.project?.items_status?.total ===
          this.project?.items_status?.approved
      );
    },
    resolved() {
      return (
        this.project?.resolve_status?.total &&
        this.project?.resolve_status?.total ===
          this.project?.resolve_status?.approved
      );
    }
  }
};
</script>