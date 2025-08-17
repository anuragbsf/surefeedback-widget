<template>
  <div
    class="ph-flex ph-cursor-pointer ph-py-8 ph-border-b ph-border-gray-200 ph-px-12"
    :class="[!isOnImage ? `ph-bg-gray-100` : ``]"
    data-cy="thread"
    ref="inner"
  >
    <div class="ph-mr-5 ph-w-12 ph-h-12" @click="navigate">
      <div class="ph-relative">
        <UserAvatar :size="96" :user="user" />
        <div
          v-if="isOnImage"
          class="ph-absolute ph-w-5 ph-h-5 ph-flex ph-items-center ph-justify-center ph-left-0 ph-border-2 ph-border-white ph-rounded-full ph-shadow-lg ph-text-white ph-text-xs ph-font-bold ph-z-50 ph--ml-4"
          style="width: 20px;height: 20px;top: 50%;margin-top: -9px; font-size: 8px;"
          :class="thread.resolved ? 'ph-bg-green-500' : 'ph-bg-primary'"
        >{{ index + 1 }}</div>
        <div
          v-else-if="thread.resolved"
          class="ph-absolute ph-w-5 ph-h-5 ph-flex ph-items-center ph-justify-center ph-left-0 ph-border-2 ph-border-white ph-rounded-full ph-shadow-lg ph-text-white ph-bg-green-500 ph-text-xs ph-font-bold ph-z-50 ph--ml-4"
          style="width: 20px;height: 20px;top: 50%;margin-top: -9px; font-size: 8px;"
        >
          <feather type="check" size="8" stroke-width="4" />
        </div>
      </div>
    </div>

    <div class="ph-comment-content ph-flex-1">
      <div class="ph-comment-content__header ph-flex ph-mb-2">
        <div class="ph-flex ph-items-center">
          <div class="ph-flex ph-items-baseline">
            <strong
              data-cy="navigate"
              class="ph-font-bold ph-mr-2 ph-block ph-leading-none"
              @click="navigate"
            >{{ user && user.name }}</strong>

            <Tooltip class="ph-text-sm ph-text-gray-700 ph-leading-none" @click.native="navigate">
              <template #reference>
                <span>{{ humanTime(thread.date_gmt) }}</span>
              </template>
              {{ localTime(thread.date_gmt)}}
            </Tooltip>
          </div>

          <Tooltip
            class="ph-bg-orange-200 ph-text-orange-500 ph-p-1 ph-ml-3 ph-rounded ph-cursor-pointer"
            v-if="thread.estimated"
          >
            <feather
              slot="reference"
              type="crosshair"
              size="12"
              stroke-width="2"
            />
            {{ __('Location estimated. Click for info.', 'project-huddle') }}
          </Tooltip>
        </div>

        <Assign class="ph-ml-auto ph-pl-5" :thread="thread" tooltipPosition="top"></Assign>
      </div>

      <div
        class="ph-comment-item__text editor-content ph-mb-5"
        v-html="thread.content.rendered"
        @click="navigate"
      ></div>

      <div class="ph-flex ph-items-center">
        <ThreadControls :thread="thread" @navigate="navigate" />

        <Tooltip class="ph-ml-auto" @click.native="navigate">
          <template #reference>
            <div
              class="ph-ml-auto ph-h-5 ph-px-2 ph-util-comment-icon ph-text-white ph-flex ph-items-center ph-justify-center ph-rounded ph-mr-3 ph-text-xs ph-font-bold"
              :class="commentColor"
            >{{ replies }}</div>
          </template>
          {{ sprintf( _nx( '%s reply', '%s replies', replies, 'number of replies to a comment thread', 'project-huddle' ), replies) }}
        </Tooltip>
      </div>
    </div>
  </div>
</template>

<script>
import UserAvatar from "@app/components/ui/shared/UserAvatar";
import Tooltip from "@app/components/ui/shared/Tooltip";
import ThreadControls from "./ThreadControls";
import Assign from "@app/components/mockups/shared/Assign";

import Thread from "@models/MockupThread";

import time from "@app/mixins/time";

let { registerComponent } = ph.components;
import ResizeObserver from "resize-observer-polyfill";

import { get, sync } from "vuex-pathify";

export default registerComponent({
  name: "panel.threads.thread",
  mixins: [time],

  components: {
    ThreadControls,
    UserAvatar,
    Tooltip,
    Assign
  },

  props: {
    thread: Object
  },

  computed: {
    threads: get("entities/mockup-threads/filtered"),
    current: get("entities/mockup-threads/current"),
    scroll: sync("entities/mockup-threads/scroll"),
    isOnImage() {
      return (
        this?.currentImage?.id &&
        this?.thread?.parent_id == this?.currentImage?.id
      );
    },
    user() {
      return this?.thread?._embedded?.author?.[0];
    },
    replies() {
      var comments = this.thread.comments_count - 1;
      return comments == -1 ? 0 : comments;
    },
    commentColor() {
      if (this.thread.resolved) {
        return "ph-bg-green-500";
      }
      return this.replies === 0 ? "ph-bg-gray-500" : "ph-bg-primary";
    },
    index() {
      return _.findIndex(this.current, thread => {
        return thread.id == this.thread.id;
      });
    }
  },

  methods: {
    showInfo() {
      this.$store.commit("ui/SET_DIALOG", {
        name: "details",
        model: this.thread
      });
    },
    navigate() {
      Thread.dispatch("navigate", this.thread);
      // if (this.currentImage.id === this.thread.image.id) {
      //   this.scroll = this.thread.id;
      //   return;
      // }

      // this.$router.push(
      //   {
      //     name: "image",
      //     params: { slug: this.thread.image.slug }
      //   },
      //   () => {
      //     _.delay(() => {
      //       this.scroll = this.thread.id;
      //     }, 200);
      //   }
      // );
    }
  }
});
</script>