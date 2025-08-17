<template>
  <ThreadTemplate
    ref="template"
    v-show="positioned"
    :number="parseInt(index + 1)"
    :resolved="thread && thread.resolved"
    :getStatus="getStatus"
    :getThread="getThread"
    :left.sync="left"
    :top.sync="top"
    :show.sync="show"
    :hover.sync="hover"
    @update:dragging="dragging = $event"
    @dropped="dropped"
  >
    <ThreadBody
      v-if="show || hover"
      :thread="thread"
      :key="thread.id"
      :content.sync="content"
      @click.native="show = true"
      :disabled="disabled"
      @close="close"
      @trash="confirmTrash"
      ref="body"
    />
  </ThreadTemplate>
</template>

<script>
// components
import ThreadTemplate from "./templates/ThreadTemplate.vue";
import ThreadBody from "./parts/Body";

// functions
import { clickedLocationData, matchElement } from "@app/utility/matching";
import { fromNode } from "simple-xpath-position";

// models
import Thread from "@models/WebsiteThread";
import User from "@models/User";
import Comment from "@models/Comment";
// mixins
import threadshow from "./mixins/thread-show";
import disabled from "./mixins/thread-disabled";
import content from "./mixins/thread-new-content";
import newthread from "./mixins/thread-new";

import { get } from "vuex-pathify";
import { getAccessToken } from "@app/store/ajax/ph-fetch-jwt";

// component registration
let { registerComponent } = ph.components;

export default registerComponent({
  name: "thread",

  mixins: [threadshow, disabled, content, newthread],

  props: {
    thread: Object,
  },

  components: {
    ThreadTemplate,
    ThreadBody,
  },

  data() {
    return {
      place: {},
      left: 0,
      positioned: false,
      top: 0,
      dragging: false,
      getStatus: null
    };
  },

  computed: {
    panel: get("ui/panel"),
    showResolved: get("ui/showResolved"),
    threads: get("entities/website-threads/currentPageUnfiltered"),
    index() {
      return _.findIndex(this.threads, (thread) => {
        return thread.id == this.thread.id;
      });
    },
    shouldUpdate() {
      return !this.thread || this.dragging ? false : true;
    },
    elementIsHidden() {
      if (!Object.keys(this.place || {}).length) return false;
      let offset = this.place.offset();
      return (
        !offset || offset.top < 0 || offset.left < 0 || this.place.is(":hidden")
      );
    },
  },

  
  created() {
    // Pin Colors
    var getStatus = this.thread.is_status;
    this.getStatus = getStatus;
    var getThread = this.thread;
    this.getThread = getThread;
  },

  mounted() {
    this.initialPosition();
    this.find();
    this.$event.$on("heartbeat", this.updateCoords);
  },

  watch: {
    // hide if panel in showing
    panel(val) {
      if (val) {
        this.show = false;
      }
    },

    positioned(val) {
      if (!val) {
        return;
      }
      if (this.scroll) {
        this.scrollThread();
      }
      if (this.thread.isNew && this.thread.screenshot) {
        this.$nextTick(this.screenshot);
      }
    },

    scroll(val) {
      if (val && this.positioned) {
        this.scrollThread();
      }
    },

    show(val) {
      if (!val) {
        if (this.thread.syncing) {
          return;
        }
        if (this.thread.isNew) {
          if (!this.contentIsEmpty) {
            this.confirmRemove();
            this.show = true;
            return;
          }
          this.trash();
        }
      }
    },
  },

  methods: {
    confirmRemove() {
      this.$store.commit("ui/SET_DIALOG", {
        name: "dialog",
        title: this.__("Discard your comment?", "project-huddle"),
        message: `<p>${this.__(
          "Are you sure you want to discard your comment without saving?",
          "project-huddle"
        )}</p>`,
        success: this.trash,
      });
    },

    confirmTrash() {
      if (!this.me.id) {
        this.$store.commit("ui/SET_DIALOG", {
          name: "register",
          success: () => {
            return this.confirmTrash();
          },
        });
        return;
      }

      this.$store.commit("ui/SET_DIALOG", {
        name: "dialog",
        title: this.__("Are you sure?", "project-huddle"),
        message: `<p>${this.__(
          "Are you sure you want to trash this comment thread?",
          "project-huddle"
        )}</p>`,
        success: this.trash,
      });
    },

    async trash() {
      this.content = "";
      let data;
      try {
        data = await Thread.dispatch("trash", { thread: this.thread });
        data.api_url &&
          this.$notification({
            text: this.__("Trashed.", "project-huddle"),
            action: this.__("Undo", "project-huddle"),
            actionType: "danger",
            link: () => {
              Thread.dispatch("untrash", this.thread);
            },
            duration: 5000,
          });
      } catch (err) {
        console.error(err);
        this.$error(err);
        Thread.dispatch("untrash", this.thread);
      }
    },

    untrash(thread) {
      Thread.dispatch("patch", {
        thread,
        data: {
          status: "untrash",
        },
      });
    },

    initialPosition() {
      if (this.thread.x && this.thread.y) {
        this.left = this.thread.x;
        this.top = this.thread.y;
      } else {
        this.screenPosition(); // start with screen position
      }
    },

    scrollThread() {
      // For FireFox
      let scroller_id = jQuery(this.$el).find(".ph-comment-thread");
      let threadClass = "ph-comment-thread-" + this.thread.id;
      scroller_id.addClass(threadClass);
      let el = this.$el.querySelector(`.${threadClass}`);

      // For Chrome
      let scroller,
        pane = ph.parent.document.find(".edit-post-layout__content");

      scroller = pane.length ? pane : ph.parent.scroller;
      let offset = scroller.hasClass("edit-post-layout__content") ? 200 : 75;

      if (navigator.userAgent.indexOf("Firefox") != -1) {
        el.scrollIntoView({
          block: "start",
          behavior: "smooth",
        });
      } else {
        scroller.animate(
          {
            scrollTop: this.top - offset,
          },
          500,
          () => {
            this.scroll = null;
            this.$nextTick(() => (this.show = true));
          }
        );
      }
    },

    close() {
      this.show = this.hover = false;
    },

    dropped(element) {
      let old = _.clone(this.thread);
      // update
      let data = clickedLocationData({
        element,
        pageX: this.left,
        pageY: this.top,
        isNew: false,
      });

      this.thread.$update(data).then(() => {
        this.find();
      });

      // update if not new
      !this.thread.isNew &&
        this.$store
          .dispatch("entities/website-threads/patch", {
            thread: this.thread,
            data,
          })
          .then(([data]) => this.thread.$update(data)) // update data
          .catch((err) => {
            if (err == "register") {
              ph.store.commit("ui/SET_DIALOG", {
                name: "register",
                success: async () => {
                  await getAccessToken();
                },
              });
            }
            this.thread.$update(old);
          }); // revert
    },

    find() {
      if (!this.thread) return;
      if (this.thread.stategy && this.thread.stategy.slug === "exact-match") {
        return;
      }

      matchElement(this.thread).then(
        ({ result, strategy, estimated, orphaned }) => {
          this.place = result;
          this.thread.$update({
            strategy,
            estimated,
            orphaned,
          });
        }
      );
    },

    screenPosition() {
      if (this.thread.pageX && this.thread.pageY) {
        this.left =
          ph.parent.body[0].scrollWidth * Math.min(this.thread.pageX, 1);
        this.top =
          ph.parent.body[0].scrollHeight * Math.min(this.thread.pageY, 1);
      }
    },

    logThread: _.throttle(function (message) {
      console.groupCollapsed(message, this.index + 1);
      console.table(
        _.pick(
          JSON.parse(JSON.stringify(this.thread)),
          "screenPosition",
          "html",
          "screenshot",
          "resX",
          "resY"
        )
      );
      console.groupEnd();
    }, 5000),

    updateCoords() {
      if (!this.shouldUpdate) {
        return;
      }

      if (!Object.keys(this.place || {}).length) {
        this.screenPosition();
        _.defer(() => {
          this.positioned = true;
        });
        return;
      }

      let offset = this.place.offset();
      if (
        !offset ||
        offset.top < 0 ||
        offset.left < 0 ||
        this.place.is(":hidden")
      ) {
        this.logThread(
          "Conversation #%s point does not have an offset or is currently hidden on the page."
        );

        this.screenPosition();
        _.defer(() => {
          this.positioned = true;
        });
        return;
      }

      this.top = offset.top + this.thread.relativeY * this.place.outerHeight();
      this.left =
        offset.left -
        ph.parent.window.scrollLeft() +
        this.thread.relativeX * this.place.outerWidth();
      _.defer(() => {
        this.positioned = true;
      });
    },
  },
});
</script> 
