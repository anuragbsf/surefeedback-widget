<template>
  <ProjectsList v-bind="$props"></ProjectsList>
</template>

<script>
// components
import ProjectsList from "@app/components/projects/projects-list.vue";
import Mockup from "@app/store/models/Mockup";

export default {
  props: {
    type: {
      type: String,
      default: "mockups"
    },
    load: {
      default: true
    },
    perPage: {
      default: 10
    },
    columns: {
      default: 3
    },
    filter: {
      type: Boolean,
      default: false
    }
  },

  components: {
    ProjectsList
  },

  mounted() {
    Mockup.commit(state => {
      state.perPage = this.perPage;
    });
  }
};
</script>