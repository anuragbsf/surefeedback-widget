<template>
  <Card class="ph-project-card" :body-style="{ padding: '0px' }">
    <slot name="image"></slot>

    <div class="ph-project-card__body">
      <div class="ph-project-card__title">
        <slot name="title">
          <span v-html="titleWithFallback"></span>
        </slot>
      </div>

      <a
        v-if="link"
        :href="link"
        @click.prevent="$emit('clicked')"
        class="ph-project-card__link-cover"
      ></a>

      <slot name="body"></slot>

      <div class="ph-project-card__footer">
        <slot name="footer"></slot>
      </div>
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
.ph-project-card {
  position: relative;

  &:hover {
    transform: translate3d(0, -3px, 0);
    box-shadow: 0 2px 30px 0 rgba(0, 0, 0, 0.2);
  }

  &__link-cover {
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    bottom: 0;
  }

  .ph-project-card__body {
    padding: 35px;
  }

  &__title {
    font-size: 16px;
    line-height: 1em;
    margin-bottom: 22px;
  }

  &__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    position: relative;
  }
}
</style>