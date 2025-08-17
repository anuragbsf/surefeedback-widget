<template>
  <Card data-cy="mockup-image-card" class="ph-mockup-image-card" :body-style="{ padding: '0px' }">
    <div class="ph-image-wrapper">
      <!-- new version pending tag -->
      <Tag
        size="mini"
        class="ph-version-tag"
        data-cy="new-version-tag"
        v-if="image.version"
      >New Version Pending</Tag>

      <!-- media type tag -->
      <Tag size="mini" class="ph-type-tag" v-if="image.type !== 'image'">{{ image.type }}</Tag>

      <!-- preview image -->
      <cardImage v-bind:image="image"></cardImage>

      <!-- overlay -->
      <div class="ph-overlay" v-if="image.link"></div>

      <!-- view image button -->
      <span class="ph-image-view ph-project-action" v-if="image.link">
        <a :href="image.link">{{ viewImage }}</a>
      </span>
    </div>

    <div style="padding: 10px 30px 30px;">
      <template v-if="image.approved">
        <ApprovalBadge
          v-on:click="$emit('selected')"
          class="ph-image-wrapper__approval-badge"
          v-if="image.approval_data"
          :by="image.approval_data.by"
          :on="image.approval_data.on"
        ></ApprovalBadge>
        <ApprovalBadge
          v-else
          class="ph-image-wrapper__approval-badge"
          v-on:click="$emit('selected')"
        ></ApprovalBadge>
      </template>

      <!-- editable title -->
      <editable
        tag="h3"
        class="ph-card-title"
        :value="image.title.rendered"
        v-on:update="updateTitle($event)"
      ></editable>
      <!-- editable title -->
      <ElSwitch
        class="resolve-switch"
        v-if="image.version"
        :value="image.resolved"
        @change="markResolved(image)"
        active-text="Resolve all conversations?"
      ></ElSwitch>

      <Row type="flex" class="card-bottom" justify="space-between">
        <!-- comment approval data -->
        <Tooltip
          v-if="image.resolve_status"
          class="item"
          effect="dark"
          :content="__('View Comments', 'project-huddke')"
          placement="top"
        >
          <TagStatus
            class="ph-mockup-image-card__comment-status ph-project-listing__trigger"
            :total="image.resolve_status.total"
            :resolved="image.resolve_status.resolved"
            v-on:click="$emit('selected')"
          ></TagStatus>
        </Tooltip>

        <Dropdown data-cy="image-settings" size="medium" :show-timeout="0" placement="top-end">
          <div class="dropdown-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="16"
              hight="16"
              fill="currentColor"
            >
              <path
                d="M7,6H6V3A1,1,0,0,0,4,3V6H3A1,1,0,0,0,3,8H7A1,1,0,0,0,7,6ZM5,10a1,1,0,0,0-1,1V21a1,1,0,0,0,2,0V11A1,1,0,0,0,5,10Zm7,8a1,1,0,0,0-1,1v2a1,1,0,0,0,2,0V19A1,1,0,0,0,12,18Zm9-8H20V3a1,1,0,0,0-2,0v7H17a1,1,0,0,0,0,2h4a1,1,0,0,0,0-2Zm-2,4a1,1,0,0,0-1,1v6a1,1,0,0,0,2,0V15A1,1,0,0,0,19,14Zm-5,0H13V3a1,1,0,0,0-2,0V14H10a1,1,0,0,0,0,2h4a1,1,0,0,0,0-2Z"
              />
            </svg>
          </div>
          <DropdownMenu slot="dropdown">
            <slot name="dropdownStart"></slot>
            <DropdownItem v-if="image.id" @click.native="newVersion" data-cy="new-version">
              <!--prettyhtml-ignore-->
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path
  d="M19,11H13V5a1,1,0,0,0-2,0v6H5a1,1,0,0,0,0,2h6v6a1,1,0,0,0,2,0V13h6a1,1,0,0,0,0-2Z"
/>
              </svg>
              New Version
            </DropdownItem>
            <DropdownItem
              v-if="image.id"
              @click.native="showVersions = true"
              data-cy="show-versions"
            >
              <!--prettyhtml-ignore-->
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path
  d="M21,2H9A1,1,0,0,0,8,3V7H6A1,1,0,0,0,5,8v4H3a1,1,0,0,0-1,1v8a1,1,0,0,0,1,1h8a1,1,0,0,0,1-1V19h4a1,1,0,0,0,1-1V16h4a1,1,0,0,0,1-1V3A1,1,0,0,0,21,2ZM10,20H4V14h6Zm5-3H12V13a1,1,0,0,0-1-1H7V9h8Zm5-3H17V8a1,1,0,0,0-1-1H10V4H20Z"
/>
              </svg>
              Versions
            </DropdownItem>
            <DropdownItem data-cy="display-options" @click.native="showDialog = true">
              <!--prettyhtml-ignore-->
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path
  d="M16,10H14V8a1,1,0,0,0-1-1H8A1,1,0,0,0,7,8v5a1,1,0,0,0,1,1h2v2a1,1,0,0,0,1,1h5a1,1,0,0,0,1-1V11A1,1,0,0,0,16,10Zm-6,1v1H9V9h3v1H11A1,1,0,0,0,10,11Zm5,4H12V12h3Zm6,3.28V5.72A2,2,0,1,0,18.28,3H5.72A2,2,0,1,0,3,5.72V18.28A2,2,0,1,0,5.72,21H18.28A2,2,0,1,0,21,18.28Zm-2,0a1.91,1.91,0,0,0-.72.72H5.72A1.91,1.91,0,0,0,5,18.28V5.72A1.91,1.91,0,0,0,5.72,5H18.28a1.91,1.91,0,0,0,.72.72Z"
/>
              </svg>
              Display Options
            </DropdownItem>
            <DropdownItem divided @click.native="trash" data-cy="trash-image" style="color:#b32d2e;">
              <!--prettyhtml-ignore-->
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path
  d="M20,6H16V5a3,3,0,0,0-3-3H11A3,3,0,0,0,8,5V6H4A1,1,0,0,0,4,8H5V19a3,3,0,0,0,3,3h8a3,3,0,0,0,3-3V8h1a1,1,0,0,0,0-2ZM10,5a1,1,0,0,1,1-1h2a1,1,0,0,1,1,1V6H10Zm7,14a1,1,0,0,1-1,1H8a1,1,0,0,1-1-1V8H17Z"
/>
              </svg>
              Trash Image
            </DropdownItem>
            <slot name="dropdownEnd"></slot>
          </DropdownMenu>
        </Dropdown>
      </Row>
    </div>

    <!-- display options dialog -->
    <displayOptions :open.sync="showDialog" v-if="showDialog" :image="image"></displayOptions>

    <!-- versions dialog -->
    <versions :dialog="showVersions" :image="image" v-on:close="showVersions = false"></versions>
  </Card>
</template>

<script>
import Vue from "vue";
import ApprovalBadge from "@app/components/status/approval-badge.vue";
import cardImage from "@app/components/mockup-images/card-image.vue";
import TagStatus from "@app/components/status/tag-status.vue";
import editable from "@app/components/ui/editable-text.vue";
import displayOptions from "@app/components/mockup-images/display-options.vue";
import versions from "@app/components/mockup-images/versions.vue";

import {
  Card,
  Tag,
  Switch,
  Row,
  Tooltip,
  Dropdown,
  DropdownItem,
  DropdownMenu
} from "element-ui";

import Image from "@app/store/models/Image.js";

import { __ } from "@wordpress/i18n";

export default {
  inheritAttrs: false,

  props: {
    image: Object
  },

  data() {
    return {
      showDialog: false,
      showVersions: false
    };
  },

  components: {
    ApprovalBadge,
    TagStatus,
    Tooltip,
    Card,
    Tag,
    ElSwitch: Switch,
    Row,
    Dropdown,
    DropdownItem,
    DropdownMenu,
    cardImage,
    editable,
    displayOptions,
    versions
  },

  computed: {
    viewImage() {
      return __("View Image", "project-huddle");
    }
  },

  methods: {
    updateTitle($event) {
      this.image.$update({
        title: {
          rendered: $event,
          raw: $event
        }
      });
    },

    updateOptions(options) {
      this.image.$update({
        options
      });
    },

    markResolved(image) {
      this.image.$update({
        resolved: !this.image.resolved
      });
    },

    newVersion(e) {
      this.file_frame = wp.media(
        ph.hooks.applyFilters(
          "ph.file_frame.newVersion.options",
          {
            title: jQuery(e.target).data("uploader-title"),
            button: {
              text: jQuery(e.target).data("uploader-button-text")
            },
            library: {
              type: "image"
            },
            multiple: false
          },
          this,
          e
        )
      );

      // select event for frame
      this.file_frame.on("select", this.selectedVersion);

      // Finally, open the modal
      this.file_frame.open();
    },

    selectedVersion: function() {
      // When an image is selected, run a callback.
      var selection = this.file_frame.state().get("selection");

      // broadcast
      ph.hooks.doAction("ph.image.newVersion.selected", selection, this);

      if (selection.length) {
        selection.map(attachment => {
          // bail for non-images
          if (attachment.get("type") !== "image") {
            return;
          }
          Image.update({
            where: this.image.id,
            data: {
              url: "",
              featured_media: attachment.get("id"),
              _mediaURL: "",
              version: true,
              title: {
                raw: attachment.get("title"),
                rendered: attachment.get("title")
              },
              _embedded: {
                "wp:featuredmedia": [attachment.toJSON()]
              }
            }
          });
        });
      }
    },

    trash($event) {
      Vue.prototype.$confirm(
        __("Are you sure you want to trash this image?", "project-huddle"),
        __("Are you sure?", "project-huddle"),
        {
          cancelButtonText: __("Cancel", "project-huddle"),
          confirmButtonText: __("Trash It", "project-huddle"),
          callback: action => {
            if (action === "confirm") {
              if (this.image.date) {
                Image.dispatch("$delete", {
                  params: {
                    id: this.image.id
                  }
                })
                  .then(() => {
                    Vue.prototype.$message({
                      message: __(
                        "Successfully moved to trash.",
                        "project-huddle"
                      ),
                      type: "success"
                    });
                    this.image.$delete();
                  })
                  .catch(error => {
                    Vue.prototype.$message({
                      message: __(
                        "Something went wrong. Please reload the page and try again.",
                        "project-huddle"
                      ),
                      type: "error"
                    });
                  });
              } else {
                Vue.prototype.$message({
                  message: __("Successfully moved to trash.", "project-huddle"),
                  type: "success"
                });
                Image.delete({ where: this.image.$id });
              }
            }
          }
        }
      );
    }
  },

  beforeMount() {
    ph.hooks.doAction("ph.imageCard.beforeMount", this);
  },

  mounted() {
    ph.hooks.doAction("ph.imageCard.mounted", this);
  }
};
</script>

<style lang="scss">
.ph-image-wrapper {
  .el-loading-mask {
    background: #23282d;

    .el-loading-spinner .path {
      stroke: #fff !important;
    }
  }

  &__approval-badge {
    margin: 10px 0;
  }
}

.ph-mockup-image-card {
  &__comment-status {
    cursor: pointer;
  }

  .ph-image-wrapper {
    cursor: -webkit-grab;
    cursor: -moz-grab;
  }
  .dropdown-icon {
    cursor: pointer;
  }
  .ph-version-tag {
    position: absolute;
    top: 10px;
    left: 10px;
    z-index: 9;
    background: rgba(0, 0, 0, 0.8);
    color: #fff;
    border: none;
  }
  .ph-type-tag {
    position: absolute;
    top: 10px;
    right: 10px;
    z-index: 9;
    background: rgba(0, 0, 0, 0.3);
    color: #fff;
    border: none;
  }
  .resolve-switch {
    padding: 15px 30px;
    background: #f7f7f7;
    margin: 0px -30px;
    width: 150%;
    .el-switch__label * {
      font-size: 12px;
      white-space: nowrap;
    }
  }
}
</style>
