<template>
  <ThreadTemplate
    ref="template"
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
      :thread="thread"
      :key="thread.id"
      @click.native="show = true"
      :disabled="disabled"
      @close="close"
      ref="body"
    />
  </ThreadTemplate>
</template>

<script>
// components
import ThreadTemplate from "./templates/ThreadTemplate.vue";
import ThreadBody from "./parts/Body";

// functions
import { fromNode } from "simple-xpath-position";
import _get from "lodash.get";
import screenshot from "@app/utility/screenshot";

// models
import Thread from "@models/MockupThread";
import User from "@models/User";
import Comment from "@models/Comment";
// mixins
import threadshow from "./mixins/thread-show";
import disabled from "./mixins/thread-disabled";

// component registration
let { registerComponent } = ph.components;

import { get } from "vuex-pathify";

export default registerComponent({
  name: "thread",

  mixins: [threadshow, disabled],

  props: {
    thread: Object
  },

  components: {
    ThreadTemplate,
    ThreadBody
  },

  data() {
    return {
      dragging: false,
      getStatus: null,
      getThread: null
    };
  },

  computed: {
    threads: get("entities/mockup-threads/filtered"),
    current: get("entities/mockup-threads/current"),
    panel: get("ui/panel"),
    left: {
      get() {
        return this.thread.relativeX * 100;
      },
      set(val) {
        this.thread.$update("relativeX", val / 100);
      }
    },
    top: {
      get() {
        return this.thread.relativeY * 100;
      },
      set(val) {
        this.thread.$update("relativeY", val / 100);
      }
    },
    index() {
      return _.findIndex(this.current, thread => {
        return thread.id == this.thread.id;
      });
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
    this.scroll && this.scrollThread();
    this.newThread();
  },

  watch: {
    panel(val) {
      if (val) {
        this.show = false;
      }
    },
    scroll(val) {
      if (val) {
        this.scrollThread();
      }
    }
  },

  methods: {
    scrollThread() {
      let scroller = jQuery(this.$el).closest(".ph-project-scroll-container");

      // convert to px
      let scrollTop = scroller.prop("scrollHeight") * (this.top / 100) - 75;
      let scrollLeft =
        scroller.prop("scrollWidth") * (this.left / 100) -
        scroller.prop("clientWidth") / 2;

      scroller.animate(
        {
          scrollTop,
          scrollLeft
        },
        500,
        () => {
          this.scroll = null;
          this.$nextTick(() => (this.show = true));
        }
      );
    },

    newThread() {
      if (!this.thread.isNew) {
        return;
      }
      // show
      this.show = true;
      this.thread.$update({
        members: _.compact(
          _.uniq([...[this.me.id], ...PH_Settings?.default_thread_members])
        )
      });
    },

    close() {
      this.show = false;
      this.hover = false;
    },

    dropped({ x, y }) {
      // update
      let data = {
        relativeX: x,
        relativeY: y
      };

      this.thread.$update(data);

      // save
      !this.thread.isNew &&
        this.$store
          .dispatch("entities/mockup-threads/patch", {
            post: this.thread,
            data
          })
          .then(([data]) => this.thread.$update(data)) // update data
          .catch(err => this.thread.$update(old)); // revert
    }
  }
});
</script> 