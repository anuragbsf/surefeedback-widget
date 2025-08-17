<template>
  <div
    style="z-index: 999999"
    class="ph-fixed ph-top-0 ph-left-0 ph-bottom-0 ph-right-0 ph-w-screen ph-min-h-screen ph-bg-gray-200 ph-flex ph-items-center ph-overflow-auto ph-flex-col"
  >
    <div class="ph-w-full ph-p-6 ph-bg-white ph-shadow-md ph-relative ph-z-50">
      <Stepper />
    </div>
    <div class="ph-flex-1 ph-overflow-auto ph-w-full" ref="scroll">
      <div class="ph-w-full ph-max-w-2xl ph-m-auto ph-h-full ph-flex ph-items-center">
        <div class="ph-my-auto ph-w-full ph-py-12">
          <Logo class="ph-text-gray-400 ph-w-64 ph-mx-auto ph-mb-16" />
          <div class="ph-bg-white ph-shadow-lg sm:ph-rounded">
            <slot />
          </div>
          <div class="ph-text-center ph-mt-8">
            <a
              :href="url"
              class="ph-text-sm ph-text-gray-500"
            >{{__('Return To Dashboard', 'project-huddle')}}</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Stepper from "../components/Stepper";
import Logo from "../components/Logo";
export default {
  components: {
    Stepper,
    Logo
  },
  computed: {
    lastStep() {
      return this.$route.name === "ready";
    },
    url() {
      return phData.admin_url;
    }
  },
  watch: {
    $route() {
      this.$refs.scroll.scrollTop = 0;
    }
  }
};
</script>