<template>
  <div class="lg:ph-flex lg:ph-items-center lg:ph-justify-between">
    <div class="ph-flex-1 ph-min-w-0">
      <h2
        class="ph-text-3xl ph-font-bold ph-leading-7 ph-text-gray-900 sm:ph-text-3xl sm:ph-leading-9 sm:ph-truncate"
        v-html="project.title.rendered"
      ></h2>
      <div class="ph-mt-2 ph-flex ph-flex-col sm:ph-flex-row sm:ph-flex-wrap">
        <a
          :href="project.link"
          class="ph-font-medium ph-text-primary hover:ph-opacity-75 ph-transition ph-ease-in-out ph-duration-150"
        >{{ __('View Project', 'project-huddle') }} &rarr;</a>
      </div>
    </div>

    <div class="ph-flex ph-mt-4 lg:ph-mt-0 lg:ph-ml-4">
      <Progress :project="project" class="ph-w-full ph-max-w-xl" />
    </div>
  </div>
</template>

<script>
import Progress from "./ItemProgress";
export default {
  components: {
    Progress
  },
  props: {
    project: Object
  }
};
</script>