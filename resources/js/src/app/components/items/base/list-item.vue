<template>
  <Card class="ph-project-list-card" :body-style="{ padding: '30px' }">
    <a
      v-if="link"
      :href="link"
      @click.prevent="$emit('clicked')"
      class="ph-project-list-card__link-cover"
    ></a>

    <div class="ph-project-list-card__left">
      <div class="ph-project-list-card__title">
        <slot name="title">
          <span v-html="titleWithFallback"></span>
        </slot>
      </div>
      <div class="ph-project-list-card__body">
        <slot name="body"></slot>
      </div>
    </div>

    <div class="ph-project-list-card__right">
      <slot name="footer"></slot>
    </div>
  </Card>
</template>

<script>
import { Card } from "element-ui";

export default {
  props: {
    title: {
      type: String,
      default: "Untitled"
    },
    link: {
      type: String,
      default: ""
    }
  },

  components: {
    Card
  },

  computed: {
    titleWithFallback() {
      return this.title ? this.title : "Untitled";
    }
  }
};
</script>

<style lang="scss">
.ph-project-list-card {
  position: relative;
  display: flex;
  align-items: center;

  &:hover {
    box-shadow: 0 2px 30px 0 rgba(0, 0, 0, 0.05);
  }

  .el-card__body {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__link-cover {
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    bottom: 0;
  }

  &__title {
    white-space: nowrap;
  }

  &__right {
    > * {
      position: relative;
      z-index: 3;
    }
  }

  &__left {
    flex: 1 1 50%;
    display: flex;
    align-items: center;
    justify-content: flex-start;

    > * {
      flex: 0 1;
    }
  }

  .ph-project-card__status-bar {
    margin: 0 10px;
    min-width: 100px;
  }

  &__right {
    flex: 1 1 50%;
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }
}
</style>