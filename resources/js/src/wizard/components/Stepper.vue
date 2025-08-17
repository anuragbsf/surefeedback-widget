<template>
  <div class="ph-flex ph-items-center ph-justify-between ph-relative">
    <div class="ph-absolute ph-w-full ph-bg-gray-400" style="height: 1px; margin-top: 1px;"></div>
    <div
      @click="navigate(item.name, index)"
      class="ph-text-lg ph-cursor-pointer ph-font-bold ph-flex ph-items-center ph-text-gray-700 ph-bg-white ph-relative ph-px-4"
      v-for="(item, index) in items"
      :key="item.name"
    >
      <Completed v-if="isRoute(item.name) || hasCompleted(index)" class="ph-mr-3 ph-text-admin" />
      <Incomplete v-else class="ph-mr-3 ph-text-gray-500" />
      {{ item.title }}
    </div>
  </div>
</template>

<script>
import Completed from "./icons/Completed";
import Incomplete from "./icons/Incomplete";
export default {
  components: {
    Completed,
    Incomplete
  },
  data() {
    return {
      items: []
    };
  },
  mounted() {
    this.$router.options.routes.forEach(route => {
      route.title &&
        this.items.push({
          title: route.title,
          name: route.name,
          path: route.path
        });
    });
  },
  computed: {
    currentIndex() {
      let currentIndex = 0;
      this.$router.options.routes.forEach((route, index) => {
        if (this.$route.name === route.name) {
          currentIndex = index - 1;
        }
      });
      return currentIndex;
    }
  },
  methods: {
    isRoute(name) {
      return this.$route.name === name;
    },
    hasCompleted(index) {
      return index <= this.currentIndex;
    },
    navigate(name, index) {
      if (this.hasCompleted(index)) {
        this.$router.push(name);
      }
    }
  }
};
</script>