<template>
  <div
    id="_projecthuddle-container"
    style="
      position: absolute;
      width: 0;
      overflow: visible;
      height: 0;
      top: 0;
      left: 0;
      z-index: 2147483000;
    "
    data-html2canvas-ignore="true"
  >
    <slot>
      <template v-if="fetchedToken">
        <div class="ph-comment-container">
          <ThreadItem
            v-for="thread in threads"
            :key="thread.$id"
            :thread="thread"
          ></ThreadItem>
        </div>

        <Toolbar />
        <CursorTip :element="parentBody" />
        <Tooltip />
        <DialogWrapper />
        <Panel />
      </template>
      <Notifications />
      <div
        class="ph-comment-cover _ph-cursor"
        v-if="commentsEnabled"
        @click="clicked"
        style="
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 2147482999;
        "
      ></div>
    </slot>
  </div>
</template>
<script>
import store from "@website/store";
import ThreadItem from "@app/components/websites/threads/Thread";
import Toolbar from "@app/components/websites/toolbar/Toolbar";
import DialogWrapper from "../dialog/DialogWrapper";
import Panel from "@app/components/websites/panel/panel";
import Tooltip from "@app/components/websites/shared/Tooltip";
import Notifications from "@app/components/websites/notifications/Notifications";
import CursorTip from "@app/components/ui/CursorTip";
import { trailingSlashIt, normalizeURL } from "@app/utility/url";
import { get, sync, call } from "vuex-pathify";
import { clickedLocationData } from "@app/utility/matching";
import Website from "@app/store/models/Website";
import Thread from "@models/WebsiteThread";
import Page from "@models/Page";
import User from "@models/User";
import currentPage from "@app/components/websites/mixins/currentPage";
import tutorialPopup from "@app/components/websites/mixins/tutorialPopup";
import { EventBus } from "@app/utility/event-bus";
import { getAccessToken } from "@app/store/ajax/ph-fetch-jwt";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "site",
  store,

  mixins: [currentPage, tutorialPopup],

  data() {
    return {
      currentURL: "",
      show: false,
      fetched: false,
      draft: {},
      mouse: {
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
      },
      PH_Settings: PH_Settings
    };
  },

  components: {
    ThreadItem,
    Toolbar,
    CursorTip,
    Tooltip,
    DialogWrapper,
    Notifications,
    Panel,
  },

  computed: {
    parentBody() {
      return ph.parent.body;
    },
    threads() {
      return this.hideComments
        ? []
        : Thread.getters("currentPage").withAll().get();
    },
    fetchedToken: get("ui/token@fetched"),
    hideComments: sync("ui/hideComments"),
    commentsEnabled: sync("ui/commentMode"),
    fetching: sync("ui/fetching@comments"),
    showResolved: sync("ui/showResolved"),
  },

  watch: {
    showResolved() {
      this.fetchPage();
    },

    // update current page when url changes
    currentURL(val) {
      let page = Page.query()
        .where((page) => {
          return (
            trailingSlashIt(normalizeURL(page.page_url)) ===
            trailingSlashIt(normalizeURL(val))
          );
        })
        .first();
      this.fetched = false;
      this.currentPage = page;
    },

    // maybe fetch when page changes
    currentPage(val) {
      if (!this.fetched && val && val.id) {
        this.fetchPage();
      }
    },

    fetchedToken(val) {
      if (!this.fetched && val && this?.currentPage?.id) {
        this.fetchPage();
      }
    },

    commentsEnabled(val) {
      val
        ? ph.parent.document.on("mousemove", this.trackMouse)
        : ph.parent.document.off("mousemove", this.trackMouse);
    },
  },

  beforeCreate() {
    this.$store.dispatch("ui/getAccessToken");
    ph.hooks.addAction("onAuthStateChanged", "project-huddle", (data) => {
      if (data) {
        User.insertOrUpdate({ data });
      }
      this.me = data;
    });
  },

  created() {
    Website.create({ data: ph.data });
    ph.data._embedded?.members?.[0] &&
      User.insertOrUpdate({ data: ph.data._embedded?.members?.[0] });
    ph.data._embedded?.author?.[0] &&
      User.insertOrUpdate({ data: ph.data._embedded?.author?.[0] });

    this.$store.commit("entities/activity/SET_PROJECT", ph.data.id);

    this.commentScroll();
  },

  mounted() {
    this.heartbeat();
    this.setPageURL();
    this.$event.$on("heartbeat", this.setPageURL);

    ph.parent.document.on("click", () => {
      this.$store.commit("entities/website-threads/SET_ACTIVE", false);
      this.$store.commit("entities/website-threads/SET_HOVER", false);
      return true;
    });
  },

  methods: {
    trackMouse(e) {
      this.mouse.clientX = e.clientX;
      this.mouse.clientY = e.clientY;
      this.mouse.pageX = e.pageX;
      this.mouse.pageY = e.pageY;
    },

    heartbeat() {
      setInterval(() => {
        this.$event.$emit("heartbeat");
      }, 500);
    },

    bodyChanged() {
      this.$event.$emit("change:body");
    },

    setPageURL() {
      if( this.PH_Settings.ignore_query_params ) {
        this.currentURL = window.parent.location.origin + window.parent.location.pathname;
      } else {
        this.currentURL = window.parent.location.href;
      }
    },

    commentScroll() { 
      EventBus.$on("show-resolved-thread", (data) => {
        this.showResolved = data;
      });
      var scroll_to = window?.parent?.PH_Website?.comment_scroll;
      if(scroll_to == null) {
          this.$store.commit(
          "entities/website-threads/SET_SCROLL",
          ph?.data?.comment_scroll || 0,
          this.showResolved = true
        );
      } else {
        this.$store.commit(
          "entities/website-threads/SET_SCROLL",
          ph?.data?.comment_scroll || 0,
          this.showResolved = false
        );
      }
    },

    async clicked(e) {
      if (!this.commentsEnabled) return true;
      if (jQuery(e.target).hasClass("ph-annotation-dot")) return false;

      e.preventDefault();
      e.stopImmediatePropagation();

      this.commentsEnabled = false;

      this.$nextTick(() => {
        if (this.draft) {
          Thread.delete(this.draft.$id);
        }

        let element = parent.document.elementFromPoint(
          this.mouse.clientX,
          this.mouse.clientY
        );

        this.draft = Thread.insert({
          data: {
            ...clickedLocationData({
              element,
              pageX: this.mouse.pageX,
              pageY: this.mouse.pageY,
            }),
            ...{
              parent_id: this.$store.state.entities.pages.current,
              website_id: ph.data.id,
            },
          },
        });
      });

      return false;
    },

    async fetchPage() {
      if (!this?.currentPage?.id) return;
      this.fetching = true;

      let resolved = this.showResolved;

      if (ph.data.comment_scroll) {
        resolved = true;
        ph.data.comment_scroll = false;
      }

      if (!this.showResolved) {
        let resolvedThreads = Thread.query().where("resolved", true).get();
        _.each(_.pluck(resolvedThreads, "id"), (id) => {
          Thread.delete(id);
        });
      }

      try {
        await this.$store.dispatch(
          "entities/website-threads/fetchPageThreads",
          {
            page_id: this.currentPage.id,
            resolved,
          }
        );
      } finally {
        this.fetching = false;
        this.fetched = true;
      }
    },
  },
});
</script>
