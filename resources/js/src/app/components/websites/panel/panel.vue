<template>
  <Panel data-cy="panel" :show.sync="show" @after-enter="afterEnter" @after-leave="afterLeave">
    <div
      class="ph-panel ph-w-full ph-h-full ph-shadow ph-bg-white ph-antialiased ph-text-gray-700 ph-flex ph-flex-col"
    >
      <div class="ph-panel-header-wrap ph-bg-gray-900 ph-text-gray">
        <div class="ph-panel-header ph-p-12 ph-pb-8 ph-relative ph-overflow-hidden">
          <div
            v-if="logo && logo.url && windowHeight > 680"
            class="ph-mb-8 ph-overflow-hidden ph-inline-block"
            ref="logo"
          >
            <div class="ph-panel-logo">
              <img
                :src="logo.url"
                :width="logo.width"
                :height="logo.height"
                class="ph-object-contain ph-object-left"
                style="max-height: 40px; max-width: 235px;"
              />
            </div>
          </div>

          <feather
            class="ph-close-button ph-absolute ph-text-white ph-p-4 ph-cursor-pointer"
            @click.prevent="close"
            style="top: 20px;right: 20px;"
            type="x"
            size="14"
            stroke-width="3"
          />

          <div class="ph-flex ph-items-baseline">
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
        v-if="show === 'comments'"
        class="ph-panel-subheading ph-bg-gray-100 ph-py-3 ph-px-12 ph-flex ph-justify-between ph-border-b ph-border-gray-200"
        style="font-size: 12px; z-index: 2001"
      >
        <div class="ph-flex ph-items-center">
          <ThreadAssignedFilter class="ph-z-50 ph-mr-3" tooltipPosition="bottom left" />
          <ThreadPageFilter class="ph-z-50 ph-mr-3" /> 
        </div>
        <ThreadStatusFilter :show.sync="showResolved" class="ph-z-50 ph-mr-3" />
        <!-- <ShowResolved :show.sync="showResolved" /> -->
      </div>

      <div
        v-if="show === 'pages'"
        class="ph-panel-subheading ph-bg-gray-100 ph-py-3 ph-px-12 ph-flex ph-justify-between ph-items-center ph-border-b ph-border-gray-200"
        style="font-size: 12px; z-index: 2001"
      >
        <PageApprovalFilter class="ph-z-50 ph-mr-4" />
        <Tooltip v-if="!currentPage" position="bottom" @click.native="addPage">
          <template #reference>
            <div
              class="ph-inline-block ph-p-2 ph-border ph-cursor-pointer ph-select-none ph-border-gray-300 ph-leading-none ph-rounded ph-text-xs ph-font-bold hover:ph-bg-primary hover:ph-text-white hover:ph-border-primary ph-transition-color ph-transition-bg ph-transition-border ph-transition-250"
            >{{ __('Add This Page', 'project-huddle') }}</div>
          </template>
          {{ __('Add this page to pages list', 'project-huddle' ) }}
        </Tooltip>
      </div>

      <div
        v-if="show === 'activity' && isLoggedIn"
        class="ph-panel-subheading ph-bg-gray-100 ph-py-3 ph-px-12 ph-flex ph-justify-between ph-border-b ph-border-gray-200"
        style="font-size: 12px; z-index: 2001"
      >
        <div>
          <ActivityAuthorFilter class="ph-z-50" tooltipPosition="bottom left" />
        </div>
        <div class="ph-flex ph-items-center">
          <ActivityPageFilter class="ph-z-50 ph-mr-4" />
          <ActivityTypeFilter class="ph-z-50" />
        </div>
      </div>

      <div
        class="ph-panel-body ph-z-20 ph-flex ph-flex-col ph-flex-100 ph-overflow-hidden"
        ref="body"
        v-loading="!hasRendered"
      >
        <template v-if="hasRendered">
          <component
            :is="panelComponent"
            :data-cy="show"
            class="ph-h-full ph-overflow-x-hidden ph-overflow-y-auto ph-scrollbar-min-darker"
            @scroll.native="handleScroll($event, panelComponent)"
            :position="componentPosition(panelComponent)"
          ></component>
        </template>
      </div>

      <div class="ph-panel-footer ph-p-6 ph-px-12 ph-shadow-md">
        <PanelFooter />
      </div>
    </div>
  </Panel>
</template>

<script>
import Panel from "./templates/PanelTemplate";
import ThreadAssignedFilter from "./parts/threads/parts/ThreadAssignedFilter";
import ThreadPageFilter from "./parts/threads/parts/ThreadPageFilter";
import ThreadStatusFilter from "./parts/threads/parts/ThreadStatusFilter";
import ShowResolved from "@app/components/ui/panel/ShowResolved.vue";

import ActivityPageFilter from "./parts/activity/parts/ActivityPageFilter";
import ActivityTypeFilter from "./parts/activity/parts/ActivityTypeFilter";
import ActivityAuthorFilter from "./parts/activity/parts/ActivityAuthorFilter";

import PageApprovalFilter from "./parts/pages/parts/PageApprovalFilter";

import PanelFooter from "./parts/Footer";
import ThreadsList from "./parts/threads/ThreadsList";
import PagesList from "./parts/pages/PagesList";
import ActivityList from "./parts/activity/ActivityList";

import Tooltip from "@app/components/ui/shared/Tooltip";

import Thread from "@models/WebsiteThread";
import Page from "@models/Page";

import currentPage from "@app/components/websites/mixins/currentPage";
import windowHeight from "@app/components/websites/mixins/windowHeight";

let { registerComponent } = ph.components;

import { sync, get } from "vuex-pathify";

export default registerComponent({
  name: "panel",
  mixins: [windowHeight, currentPage],
  data() {
    return {
      logoScroll: 0,
      hasRendered: false,
      filter: "all",
      scroll: {},
      tabs: {
        // tasks: {
        //   name: this.__("Tasks", "project-huddle")
        // },
        comments: {
          name: this.__("Comments", "project-huddle")
        },
        pages: {
          name: this.__("Pages", "project-huddle")
        },
        activity: {
          name: this.__("Activity", "project-huddle")
          // notice: 5
        }
      }
    };
  },

  components: {
    Panel,
    PanelFooter,

    Tooltip,

    ThreadAssignedFilter,
    ThreadPageFilter,
    ThreadStatusFilter,

    ActivityPageFilter,
    ActivityTypeFilter,
    ActivityAuthorFilter,

    PageApprovalFilter,

    ShowResolved,
    ThreadsList,
    PagesList,
    ActivityList
  },

  computed: {
    isLoggedIn: get("entities/users/me@id"),
    show: sync("ui/panel"),
    panelComponent() {
      switch (this.show) {
        case "comments":
          return ThreadsList;
          break;
        case "pages":
          return PagesList;
          break;
        case "activity":
          return ActivityList;
          break;
      }
    },
    showResolved: sync("ui/showResolved"),
    activeComment: get("entities/website-threads/active"),
    logo() {
      return PH_Settings.logo;
    }
  },

  watch: {
    activeComment(val) {
      if (val) {
        this.close();
      }
    },
    show(val) {
      if (this.tabs[val]) {
        this.tabs[val].loaded = true;
      }
      _.delay(this.afterEnter, 350);
    }
  },

  mounted() {
    ph.parent.document.on("click", () => {
      this.close();
      return true;
    });
  },

  methods: {
    addPage() {
      Page.dispatch("createPage").then(([data]) => {
        this.$notification({
          text: this.__("Added.", "project-huddle"),
          type: "success",
          action: this.__("Undo", "project-huddle"),
          link: () => {
            let page = Page.find(data.id);
            Page.dispatch("trash", { page }).then(() => {
              this.$notification({
                text: this.__("Deleted.", "project-huddle")
              });
            });
          },
          duration: 5000
        });
      });
    },
    componentPosition(component) { 
      return component && this.scroll[component.name];
    },
    handleScroll(e, component) {
      this.scroll[component.name] = e.target.scrollTop;
      this.logoScroll = -e.target.scrollTop;
    },
    afterEnter() {
      this.hasRendered = true;
    },
    afterLeave() {
      this.hasRendered = false;
    },
    close() {
      this.$store.set("ui/panel", false);
    },
    login() {
      this.$store.commit("ui/SET_DIALOG", {
        name: "login"
      });
    }
  }
});
</script>