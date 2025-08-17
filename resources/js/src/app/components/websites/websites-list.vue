<template>
  <ProjectsList v-bind="$props"></ProjectsList>
</template>

<script>
import ProjectsList from "@app/components/projects/projects-list.vue";
import Website from "@app/store/models/Website";

export default {
  props: {
    type: {
      type: String,
      default: "websites"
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
    Website.commit(state => {
      state.perPage = this.perPage;
    });
  }
};
</script>