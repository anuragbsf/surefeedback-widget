<template>
  <div class="ph-task-details">
    <ph-row v-if="task.screenshot" class="ph-task-details__item is-screenshot">
      <ph-image
        class="ph-task-details__screenshot ph-task-details__modal-link"
        :src="task.screenshot"
        fit="contain"
        @click.native="websiteDialog = true"
      ></ph-image>
      <ph-dialog
        :visible.sync="websiteDialog"
        width="90%"
        custom-class="ph-screenshot-dialog is-screenshot"
        :append-to-body="true"
        :destroy-on-close="true"
      >
        <ph-image :src="task.screenshot"></ph-image>
      </ph-dialog>
    </ph-row>

    <ph-row v-if="parent && ( parent.type == 'image' || parent.type == 'pdf')">
      <ph-dialog
        :visible.sync="mockupDialog"
        width="90%"
        custom-class="ph-screenshot-dialog"
        :append-to-body="true"
        :destroy-on-close="true"
      >
        <ph-location-preview :post="parent" :task="task" :height="400" :width="650" :dotSize="24" />
      </ph-dialog>
      <ph-location-preview
        class="ph-task-details__modal-link"
        :post="parent"
        :task="task"
        @click.native="mockupDialog = true"
      />
    </ph-row>

    <ph-row
      v-if="task.page_url"
      class="ph-task-details__item"
      type="flex"
      align="middle"
      justify="space-between"
    >
      <ph-col :span="12" class="ph-task-details__label">{{ __('Location', 'project-huddle' ) }}</ph-col>
      <ph-col :span="12" class="ph-task-details__value ph-task-details__link">
        <a :href="task.link">{{ task.page_url }}</a>
      </ph-col>
    </ph-row>

    <ph-row
      v-if="task.browser && task.browserVersion"
      class="ph-task-details__item"
      type="flex"
      align="middle"
      justify="space-between"
    >
      <ph-col :span="12" class="ph-task-details__label">{{ __('Browser', 'project-huddle' ) }}</ph-col>
      <ph-col :span="12">{{ task.browser }} {{ task.browserVersion }}</ph-col>
    </ph-row>

    <ph-row
      v-if="task.resX && task.resY"
      class="ph-task-details__item"
      type="flex"
      align="middle"
      justify="space-between"
    >
      <ph-col :span="12" class="ph-task-details__label">{{ __('Browser Size', 'project-huddle' ) }}</ph-col>
      <ph-col :span="12">{{ task.resX }} x {{ task.resY }}</ph-col>
    </ph-row>

    <ph-row
      v-if="task.browserOS"
      class="ph-task-details__item"
      type="flex"
      align="middle"
      justify="space-between"
    >
      <ph-col
        :span="12"
        class="ph-task-details__label"
      >{{ __('Operating System', 'project-huddle' ) }}</ph-col>
      <ph-col :span="12">{{ task.browserOS }}</ph-col>
    </ph-row>

    <ph-row
      v-if="task.link"
      class="ph-task-details__item"
      type="flex"
      align="middle"
      justify="space-between"
    >
      <ph-col :span="12" class="ph-task-details__label">{{ __('Share Link', 'project-huddle' ) }}</ph-col>
      <ph-col :span="12">
        <a :href="task.link" @click.prevent="copy">
          <i class="el-icon-document-copy"></i>
          {{ __('Copy', 'project-huddle') }}
        </a>
      </ph-col>
    </ph-row>

    <ph-row
      v-if="task.link"
      class="ph-task-details__item"
      type="flex"
      align="middle"
      justify="space-between"
    >
      <a href="#" style="color: #F56C6C" @click.prevent="trash">
        <i class="el-icon-delete"></i>
        {{ __('Trash', 'project-huddle') }}
      </a>
    </ph-row>
  </div>
</template>

<script>
import { Row, Col, Image, Dialog } from "element-ui";
import phAjax from "@app/store/ajax/ph-ajax";

// mixins
import embeds from "@app/mixins/embeds.js";

// components
import LocationPreview from "@app/components/mockup-images/location-preview";

// utilities
import _get from "lodash.get";

// global events
import { EventBus } from "@app/utility/event-bus.js";

// directives
import Vue from "vue";
import VueClipboard from "vue-clipboard2";
Vue.use(VueClipboard);

export default {
  mixins: [embeds],

  data() {
    return {
      mockupDialog: false,
      websiteDialog: false
    };
  },

  props: {
    task: {
      type: Object,
      default() {
        return {
          _embedded: {},
          _links: {}
        };
      }
    },

    fetch: {
      type: Boolean,
      default: true
    },
    members: Array
  },

  components: {
    "ph-row": Row,
    "ph-col": Col,
    "ph-location-preview": LocationPreview,
    "ph-image": Image,
    "ph-dialog": Dialog
  },

  mounted() {
    if (this.fetch) {
      this._embedded(this.task, "up");
    }
  },

  computed: {
    parent() {
      return _get(this.task, ["_embedded", "up", 0]);
    }
  },

  methods: {
    copy() {
      this.$copyText(this.task.link)
        .then(e => {
          this.$message(this.__("Copied!", "project-huddle"));
        })
        .catch(e => {
          this.$message.error(this.__("Could not copy. :(", "project-huddle"));
          console.error(e);
        });
    },
    trash() {
      this.$confirm(
        this.__("Are you sure you want to trash this task?", "project-huddle"),
        this.__("Are you sure?", "project-huddle"),
        {
          confirmButtonText: this.__("Yes", "project-huddle"),
          cancelButtonText: this.__("Cancel", "project-huddle"),
          type: "warning",
          center: true
        }
      )
        .then(() => {
          EventBus.$emit("trashTask", this.task);
        })
        .catch(() => {
          return false;
        });
    },

    assign(id) {
      this.task.assigned = id;
      // get
      jQuery.ajax(
        _.defaults(
          {
            url: this.task._links.self[0].href + "?_embed=true",
            method: "PATCH",
            data: {
              assigned: parseInt(id)
            },
            error: (...args) => {
              console.error(args);
            }
          },
          phAjax
        )
      );
    }
  }
};
</script>

<style lang="scss">
@import "@sass/global/_mixins.scss";
.ph-screenshot-dialog {
  max-width: 650px;
  &.is-screenshot {
    max-width: 850px;
  }
  .el-dialog__body {
    padding: 0;
  }
  .el-dialog__header {
    position: absolute;
    z-index: 9999999;
    right: 0;
    top: 0;
  }

  .el-dialog__headerbtn .el-dialog__close {
    background: rgba(#23282d, 0.5);
    color: #fff;
    padding: 5px;
    transition: color 0.35s ease, background-color 0.35s ease;
  }

  .el-dialog__headerbtn:hover .el-dialog__close {
    background: #23282d;
    color: #fff;
  }
}
.ph-task-details {
  height: 100%;
  width: 100%;
  overflow: auto;
  padding: 0 20px 0 0;
  @include scrollbar;

  &__link {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__screenshot {
    max-width: 100%;
    height: auto;
    max-height: 400px;
    border-radius: 3px;
    background: #23282d;
    box-shadow: 0 0 0 1px rgba(35, 40, 45, 0.05), 0 0 10px rgba(0, 0, 0, 0.08);
  }

  &__modal-link {
    cursor: pointer;
  }

  a {
    color: var(--ph-accent-color, #4353ff);
  }

  &__item {
    display: flex;
    align-items: middle;
    justify-content: space-between;
    padding: 25px 0 10px;
    border-bottom: 1px solid #f1f1f3;

    > :last-child {
      text-align: right;
    }
  }
  &__label {
    color: #7d919a;
  }
}
</style>