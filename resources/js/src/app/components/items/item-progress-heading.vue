<template>
  <div class="ph-item-heading is-large" v-loading="loading">
    <div class="ph-item-heading__left">
      <div class="ph-item-heading__main-info">
        <!-- Minimal notice if comments are disabled for this page -->
        <div v-if="shouldShowCommentDisabledNotice" class="ph-comment-disabled-notice">
          {{
            __(
              "Note: Comment Widget is disabled for this page. Enable it from Widget Control.",
              "project-huddle"
            )
          }}
        </div>

        <Tooltip
          :content="
            sprintf(
              __('%1d of %2d resolved', 'project-huddle'),
              resolved,
              total
            )
          "
          placement="right"
        >
          <Progress
            class="ph-item-heading__group--progress"
            :show-text="false"
            type="circle"
            :width="25"
            :stroke-width="3"
            :percentage="percentage"
            :status="allResolved ? 'success' : null"
          ></Progress>
        </Tooltip>

        <ApprovalBadge
          v-if="approved && type === 'websites'"
          :by="approvedBy"
          :on="approvedOn"
        />

        <div class="ph-item-heading__title-text">
          <template v-if="!edit">
            <div
              class="ph-page-title"
              v-if="itemData.title"
              v-html="itemData.title.rendered"
            ></div>
            <div class="ph-page-link" v-if="itemData.page_url">
              {{ itemData.page_url }}
            </div>
            <div class="ph-item-heading__edit-controls" v-if="canEdit">
              <Tooltip
                class="item"
                effect="dark"
                :content="__('Edit', 'project-huddle')"
                placement="top"
                :open-delay="250"
                @click.native="edit = !edit"
              >
                <i class="el-icon-edit ph-icon"></i>
              </Tooltip>
            </div>
          </template>
          <template v-else>
            <ph-input
              v-model="itemData.title.rendered"
              class="ph-input--is-gray"
            ></ph-input>
            <ph-input
              v-model="itemData.page_url"
              v-if="itemData.page_url"
              class="ph-input--is-gray"
            ></ph-input>
            <ph-button @click="edit = false" size="small">Cancel</ph-button>
            <ph-button @click.prevent="update" type="primary" size="small"
              >Save</ph-button
            >
          </template>
        </div>
      </div>
    </div>

    <div class="ph-item-heading__right">
      <CommentIcon :class="{ 'is-grey': !unresolved }">
        {{
          sprintf(__("%s pending conversations", "project-huddle"), unresolved)
        }}
      </CommentIcon>
    </div>

    <a
      v-if="website"
      :href="itemData.link"
      class="
        el-button
        ph-task-body__location-link
        el-button--text el-button--mini
      "
      style="margin-bottom: 24px"
      target="_blank"
    >
      {{ __("View Page", "project-huddle") }}
      <i class="el-icon-arrow-right el-icon-right"></i>
    </a>

    <div class="ph-item-heading__image" v-if="type === 'mockups'">
      <template v-if="itemData.approved">
        <ApprovalBadge
          class="ph-item-heading__approval-badge"
          placement="right"
          v-if="itemData.approval_data"
          :by="itemData.approval_data.by"
          :on="itemData.approval_data.on"
        ></ApprovalBadge>

        <ApprovalBadge
          v-else
          placement="right"
          class="ph-item-heading__approval-badge"
        ></ApprovalBadge>
      </template>

      <a :href="itemData.link" target="_blank">
        <BackgroundImage
          :id="itemData.id"
          style="max-height: 200px"
        ></BackgroundImage>
      </a>
    </div>
  </div>
</template>

<script>
import { Tooltip, Progress, Input, Button } from "element-ui";
import CommentIcon from "@app/components/ui/comment-icon.vue";
import BackgroundImage from "@app/components/images/image-background-image.vue";
import ApprovalBadge from "@app/components/status/approval-badge.vue";
import { get } from "vuex-pathify";
import _get from "lodash.get";

import Website from "@models/Website";
import Image from "@models/Image";
import Page from "@models/Page";

import phAjax from "@app/store/ajax/ph-ajax";

import request from "@app/mixins/request";

export default {
  mixins: [request],

  props: ["item", "type", "id"],

  components: {
    ApprovalBadge,
    BackgroundImage,
    Tooltip,
    Progress,
    CommentIcon,
    "ph-input": Input,
    "ph-button": Button,
  },

  data() {
    return {
      itemData: {},
      loading: false,
      edit: false,
      enabledPermalinks: [],
      pageAccess: null, // <-- added for page access
    };
  },

  mounted() {
    if (this.id) {
      this.fetch();
    }
    if (this.website?.id) {
      this.fetchEnabledPages(this.website.id);
      this.fetchPageAcess(this.website.id).then((access) => {
        this.pageAccess = access;
      });
    }
  },

  methods: {
    fetch() {
      this.loading = true;
      // get
      jQuery.ajax(
        _.defaults(
          {
            url: wpApiSettings.root + "projecthuddle/v2/multiple",
            method: "GET",
            data: {
              type: ["project_image", "ph-webpage"],
              include: [this.id],
              _embed: true,
            },
            success: ([data]) => {
              console.log({ data });
              this.itemData = data;
              if (data.model_type === "page") {
                Page.insertOrUpdate({
                  data,
                });
              } else {
                Image.insertOrUpdate({
                  data,
                });
              }
            },
            complete: () => {
              this.loading = false;
            },
            error: (...args) => {
              console.error(args);
            },
          },
          phAjax
        )
      );
    },

    async update() {
      this.edit = false;
      const url = this.itemData?._links?.self?.[0]?.href;
      const payload = {
        title: this.itemData.title.rendered,
        page_url: this.itemData.page_url,
      };
      try {
        jQuery.ajax(
          _.defaults(
            {
              url: url,
              method: "PATCH",
              contentType: "application/json",
              data: JSON.stringify(payload),
              success: () => {
                this.$message.success(this.__("Updated", "project-huddle"));
              },
              error: (...args) => {
                console.error("Update failed:", args);
              },
            },
            phAjax
          )
        );
      } catch (error) {
        console.error("Unexpected error:", error);
      }
    },
    fetchEnabledPages(postId) {
      return new Promise((resolve) => {
        if (!postId) return resolve();

        jQuery.ajax({
          ...phAjax,
          url: wpApiSettings.root + "projecthuddle/v2/pages/status",
          method: "GET",
          data: { post_id: postId },
          success: (response = {}) => {
            this.enabledPermalinks = Array.isArray(response.enabled_pages)
              ? response.enabled_pages.map((page) => page.permalink)
              : [];
            resolve();
          },
          error: (xhr, status, error) => {
            console.error("Failed to fetch enabled pages:", error);
            resolve();
          },
        });
      });
    },

    fetchPageAcess(postId) {
      return new Promise((resolve) => {
        if (!postId) return resolve();

        jQuery.ajax({
          ...phAjax,
          url: wpApiSettings.root + "projecthuddle/v2/pages/access",
          method: "GET",
          data: { post_id: postId },
          success: (response = {}) => {
            resolve(response); // resolve with response
          },
          error: (xhr, status, error) => {
            console.error("Failed to fetch enabled pages:", error);
            resolve(); // resolve with undefined or you can resolve with an error object
          },
        });
      });
    },
  },

  computed: {
    me: get("me/item"),
    website() {
      if (this.$store.getters["entities/websites/query"]) {
        return this.$store.getters["entities/websites/query"]().first();
      }
      return null;
    },

    lastHistory() {
      return _get(this, "item.approved")
        ? _get(this, "item._embedded.approval_history.0.0")
        : _get(this, "website._embedded.approval_history.0.0");
    },
    approved() {
      return _get(this, "website.approved") || _get(this, "item.approved");
    },
    approvedBy() {
      return _get(this, "lastHistory.author_name");
    },
    approvedOn() {
      return _get(this, "lastHistory.date");
    },
    total() {
      return _get(this, ["itemData", "resolve_status", "total"]) || 0;
    },

    resolved() {
      return _get(this, ["itemData", "resolve_status", "resolved"]) || 0;
    },

    unresolved() {
      return this.total - this.resolved;
    },

    percentage() {
      return this.total ? Math.round((this.resolved / this.total) * 100) : 0;
    },

    allResolved() {
      return this.percentage == 100;
    },

    canEdit() {
      return this.me.id;
    },

    isCommentDisabled() {
      if (!this.enabledPermalinks || this.enabledPermalinks.length === 0) {
        console.log("Comments DISABLED: No enabledPermalinks restrictions");
        return true; // Disable comments by default
      }

      const enabledUrls = this.enabledPermalinks
        .map((permalink) => {
          try {
            const normalizedUrl = permalink.replace(/\/$/, "").toLowerCase();
            const url = new URL(normalizedUrl);
            return {
              fullUrl: normalizedUrl, // Full URL
              path: url.pathname || "/", // Slug/Path
            };
          } catch (e) {
            console.error("Invalid URL in enabledPermalinks:", permalink);
            return null;
          }
        })
        .filter(Boolean); // Remove null values caused by invalid URLs

      const itemUrl =
        this.itemData?.page_url?.replace(/\/$/, "").toLowerCase() || "/";
      const itemSlug =
        new URL(itemUrl, "http://example.com").pathname.toLowerCase() || "/";

      const isMatch = enabledUrls.some(
        ({ fullUrl, path }) => itemUrl === fullUrl || itemSlug === path
      );

      console.log("Comparison:", {
        enabledUrls,
        itemUrl,
        itemSlug,
        isMatch,
      });

      return !isMatch;
    },

    shouldShowCommentDisabledNotice() {
      // Show the notice ONLY if isCommentDisabled && access_enabled !== false
      if (
        this.pageAccess &&
        typeof this.pageAccess.access_enabled !== "undefined"
      ) {
        return this.isCommentDisabled && this.pageAccess.access_enabled;
      }
      // Fallback to original behavior if pageAccess isn't loaded yet
      return this.isCommentDisabled;
    },
  },
};
</script>

<style lang="scss">
.ph-comment-disabled-notice {
  background: #ffecc7;
  color: #945c00;
  padding: 8px 16px;
  border-radius: 3px;
  margin-bottom: 10px;
  font-size: 13px;
  width: 85%;
}
.ph-input {
  &--is-gray {
    margin-bottom: 15px;

    .el-input__inner {
      background: #e8e8e8;
      border: none;
      outline: none !important;
      box-shadow: none !important;
    }
  }
}
.ph-item-heading.is-large {
  text-transform: none;
  line-height: 1.4em;
  font-style: normal;
  font-size: 16px;
  color: #222;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;

  .ph-item-heading__left,
  .ph-item-heading__right {
    > * {
      margin-right: 10px;
    }

    margin-bottom: 25px;
  }

  .ph-item-heading__main-info {
    width: 100%;
    > *:not(:last-child) {
      margin-bottom: 15px;
    }
  }

  .ph-item-heading__image {
    width: 100%;
    border-radius: 4px;
    overflow: hidden;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    position: relative;
  }

  .ph-item-heading__approval-badge {
    position: absolute;
    top: 8px;
    left: 8px;
    z-index: 3;
    background: #fff;
    border-radius: 3px;
  }

  .ph-item-heading__left {
    display: flex;
    align-items: flex-start;
    width: 100%;
  }

  .ph-item-heading__right {
    justify-content: flex-end;
    display: flex;
    flex-direction: column;

    > :last-child {
      margin-top: auto;
    }
  }

  .ph-item-heading__title-text {
    font-size: 24px;
    margin-bottom: 5px;
    padding-right: 30px;
    position: relative;

    &:hover .ph-item-heading__edit-controls {
      opacity: 1;
    }

    .ph-item-heading__edit-controls {
      position: absolute;
      top: 0;
      right: 0;
      opacity: 1;
      transition: opacity 0.25s ease;

      .ph-icon {
        color: #51595f;
        display: inline-block;
        width: 18px;
        height: 25px;
        line-height: 25px;
        text-align: center;
        cursor: pointer;
        opacity: 0.4;
        font-size: 14px;
      }
    }
  }

  .ph-page-link {
    display: block;
    opacity: 0.5;
    font-weight: normal;
    font-size: 10px;
    text-decoration: none;
    color: inherit;
    border: none;
  }

  .ph-page-title {
    margin-bottom: 3px;
  }
}
</style>