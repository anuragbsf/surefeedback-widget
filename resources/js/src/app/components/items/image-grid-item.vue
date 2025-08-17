<template>
  <GridItem v-on:clicked="loadProject" :link="image.link">
    <template v-slot:image>
      <CardImage v-if="image" :image="image" :ratio="0.65"></CardImage>
    </template>

    <template v-slot:body>
      <MockupImageStatus
        class="ph-project-card__status-bar"
        :total="status.total"
        :approved="status.approved"
      ></MockupImageStatus>
    </template>

    <template v-slot:footer>
      <AvatarStack :members="members" :limit="3"></AvatarStack>
      <ImageCommentStatus v-if="image && image.resolve_status" v-bind="image.resolve_status"></ImageCommentStatus>
    </template>
  </GridItem>
</template>

<script>
import CardImage from "@app/components/mockup-images/card-image.vue";
import ImageCommentStatus from "@app/components/status/image-comment-status.vue";
import MockupImageStatus from "@app/components/status/mockup-image-status.vue";
import AvatarStack from "@app/components/members/avatar-stack.vue";
import GridItem from "@app/components/items/base/grid-item.vue";

import Image from "@app/store/models/Image";

export default {
  props: {
    title: {
      type: String,
      default: "Untitled"
    },

    members: {
      type: Array,
      default() {
        return [];
      },
    },

    status: {
      type: Object,
      default: () => {
        return {
          on: "",
          by: "",
          total: 0,
          approved: null,
          resolved: 0
        };
      }
    },

    avatarLimit: {
      type: Number,
      default: 3
    },

    link: {
      type: String,
      default: ""
    },

    id: {
      type: Number,
      default: 0
    }
  },

  components: {
    GridItem,
    CardImage,
    ImageCommentStatus,
    MockupImageStatus,
    AvatarStack
  },

  computed: {
    titleWithFallback() {
      return this.title ? this.title : "Untitled";
    },

    image() {
      return _.first(
        Image.query()
          .where("parent_id", this.id)
          .get()
      );
    },

    approved() {
      return !_.isNull(this.status.approved)
        ? this.status.approved
        : this.status.resolved;
    },

    total() {
      return this.status.total;
    },

    remaining() {
      return this.total - this.approved;
    },

    percentage() {
      return parseInt((this.approved / this.total) * 100);
    },

    barStatus() {
      return this.percentage === 100 ? "success" : null;
    }
  },
  methods: {
    loadProject() {
      this.$emit("selected");
    }
  }
};
</script>

<style lang="scss">
.ph-project-card {
  &__status-bar {
    margin-bottom: 22px;
    display: block;
  }
}
</style>