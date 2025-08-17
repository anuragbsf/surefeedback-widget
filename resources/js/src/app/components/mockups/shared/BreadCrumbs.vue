<template>
  <div class="ph-flex ph-items-center ph-text-lg ph-cursor-pointer ph-space-x-3">
    <div
      @click="toggle"
      class="ph-hidden xl:ph-block" v-html="mockup.title.rendered "
    >{{ mockup.title.rendered || __('Untitled', 'project-huddle' ) }}</div>
    <template v-if="image && image.title.rendered">
      <div class="ph-hidden xl:ph-block">
        <feather type="chevron-right" class="ph-w-4 ph-h-4 ph-opacity-50" @click="toggle" />
      </div>
      <span class="ph-hidden lg:ph-block" v-html="image.title.rendered" @click="toggle"></span>
      <div>
        <VersionBadge class="ph-ml-2" data-cy="version-badge" :image="image" />
      </div>
    </template>
  </div>
</template>

<script>
import Mockup from "@models/Mockup";
import VersionBadge from "@app/components/mockups/image/VersionBadge";
import { get, sync } from "vuex-pathify";

export default {
  components: {
    VersionBadge
  },
  computed: {
    mockup() {
      return Mockup.query().first();
    },
    image: get("entities/images/current"),
    open: sync("ui/grid@open")
  },
  methods: {
    toggle() {
      this.open = !this.open;
    }
  }
};
</script>