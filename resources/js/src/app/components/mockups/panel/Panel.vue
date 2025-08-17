<template>
  <transition name="ph-slide">
    <div
      data-cy="panel"
      class="ph-w-full ph-h-full ph-fixed ph-top-0 ph-right-0 ph-bottom-0 ph-shadow-md ph-z-50 ph-bg-white ph-shadow-lg"
      :style="{'max-width': '360px', height: `${height}px`}"
      v-if="show || loaded"
      v-show="show"
    >
      <div
        class="ph-panel ph-w-full ph-h-full ph-shadow ph-bg-white ph-antialiased ph-text-gray-700 ph-flex ph-flex-col"
      >
        <div class="ph-panel-header-wrap ph-bg-dark-gray-800">
          <div class="ph-panel-header ph-p-8 ph-relative ph-overflow-hidden">
            <feather
              class="ph-close-button ph-absolute ph-top-0 ph-right-0 ph-text-white ph-p-4 ph-m-4 ph-cursor-pointer"
              @click.prevent="show = false"
              type="x"
              size="14"
              stroke-width="3"
            />

            <div class="ph-flex ph-items-baseline ph-pr-12">
              <div
                class="ph-cursor-pointer ph-uppercase ph-mr-8 ph-text-xs ph-font-bold ph-tracking-widest ph-flex ph-items-center"
                v-for="(tab, index) in tabs"
                :key="index"
                :class="[ show === index ? 'ph-text-white': 'ph-text-gray-500']"
                @click="show = index"
              >
                {{ tab.name }}
                <feather
                  v-if="tab.notice"
                  type="circle"
                  class="ph-ml-2 ph-block ph-text-primary"
                  size="8"
                  stroke-width="6"
                />
              </div>
            </div>
          </div>
        </div>

        <div
          class="ph-panel-body ph-z-20 ph-flex ph-flex-col ph-flex-100 ph-overflow-hidden"
          ref="body"
        >
          <keep-alive>
            <component :is="panelComponent" :data-cy="show" class="ph-h-full ph-overflow-hidden"></component>
          </keep-alive>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
import ThreadsList from "./parts/thread/ThreadList";
import ActivityList from "./parts/activity/ActivityList";
import { sync, get } from "vuex-pathify";

export default {
  data() {
    return {
      height: 0,
      loaded: false,
      controls: null,
      tabs: {
        comments: {
          name: this.__("Comments", "project-huddle")
        },
        activity: {
          name: this.__("Activity", "project-huddle")
          // notice: 5
        }
      }
    };
  },
  computed: {
    show: sync("ui/panel"),
    toolbarHeight: get("ui/toolbarHeight"),
    activeComment: get("entities/mockup-threads/active"),
    gridOpen: get("ui/grid@open"),
    showResolved: get("ui/showResolved"),
    panelComponent() {
      switch (this.show) {
        case "comments":
          return ThreadsList;
          break;
        case "pages":
          // return PagesList;
          break;
        case "activity":
          return ActivityList;
          break;
      }
      return null;
    }
  },
  mounted() {
    jQuery(window).on("resize", this.setHeight);
    if (this.show) {
      this.loaded = true;
    }
  },
  watch: {
    toolbarHeight(val) {
      this.setHeight();
    },
    activeComment(val) {
      if (val) {
        this.show = false;
      }
    },
    gridOpen(val) {
      if (val) {
        this.show = false;
      }
    },
    show(val) {
      if (val) {
        this.loaded = true;
      }
    }
  },
  methods: {
    setHeight() {
      this.height = window.innerHeight - this.toolbarHeight;
    }
  }
};
</script>