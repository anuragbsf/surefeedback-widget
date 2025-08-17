<template>
  <div :style="{'min-height': `${minHeight}px`}">
    <div
      class="ph-flex ph-cursor-pointer ph-py-10 ph-border-b ph-border-gray-200 ph-px-12"
      v-if="isInView"
      :class="[!isOnPage ? `ph-bg-gray-100` : ``]"
      data-cy="thread"
      ref="inner"
    >
      <div class="ph-mr-5 ph-w-12 ph-h-12" @click="navigate">
        <div class="ph-relative">
          <UserAvatar :size="96" :user="user" />
          <div
            v-if="isOnPage"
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

          <Assign class="ph-ml-auto ph-pl-5 ph-z-50" :thread="thread" tooltipPosition="top"></Assign>
        </div>

        <div
          class="ph-comment-item__text editor-content ph-mb-5"
          v-html="thread.content.rendered"
          @click="navigate"
        ></div>

        <div class="ph-flex ph-items-center">
          <ThreadControls :thread="thread" />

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
  </div>
</template>

<script>
import UserAvatar from "@app/components/ui/shared/UserAvatar";
import Tooltip from "@app/components/ui/shared/Tooltip";
import ThreadControls from "./ThreadControls";
import Assign from "@app/components/websites/shared/Assign";

import Thread from "@models/WebsiteThread";

import time from "@app/mixins/time";
import currentPage from "@app/components/websites/mixins/currentPage";
import navigateThread from "@app/components/websites/mixins/navigateThread";

let { registerComponent } = ph.components;
import ResizeObserver from "resize-observer-polyfill";

export default registerComponent({
  name: "panel.threads.thread",
  mixins: [time, currentPage, navigateThread],

  components: {
    ThreadControls,
    UserAvatar,
    Tooltip,
    Assign
  },

  props: {
    thread: Object
  },

  data() {
    return {
      isInView: false,
      minHeight: 150
    };
  },

  mounted() {
    this.observers();
  },

  computed: {
    isOnPage() {
      return (
        this?.currentPage?.id &&
        this?.thread?.parent_id == this?.currentPage?.id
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
      if (this.replies === 0) {
        return "ph-bg-gray-500";
      }
      if (this.thread.resolved) {
        return "ph-bg-green-500";
      } else {
        return "ph-bg-primary";
      }
    },
    threads() {
      return Thread.query()
        .where("parent_id", this.$store.state.entities.pages.current)
        .orderBy(thread => {
          return thread.date_gmt ? thread.date_gmt : -1;
        })
        .with("comments")
        .get();
    },
    index() {
      return _.findIndex(this.threads, thread => {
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

    observers() {
      // update if is in view
      new IntersectionObserver(
        (changes, observer) => {
          changes.forEach(change => {
            this.isInView = change.isIntersecting ? true : false;
          });
        },
        {
          root: jQuery(this.$el).closest("ph-overflow-auto")[0],
          rootMargin: `${this.minHeight * 5}px`,
          threshold: [0, 1]
        }
      ).observe(this.$el);

      // new minimum size if resized and showing
      new ResizeObserver(() => {
        if (this.$refs.inner) {
          this.minHeight = this.$refs.inner.offsetHeight;
        }
      }).observe(this.$el);
    }
  }
});
</script>