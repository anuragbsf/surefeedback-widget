<template>
  <div v-if="!comment.is_private || is_accessible()" class="ph-comment-item">
    <slot name="before"></slot>
    <div class="ph-comment-item__avatar">
      <ph-avatar
        :user="user"
        :width="40"
        :size="96"
        style="margin-right: 15px"
      ></ph-avatar>
    </div>

    <div class="ph-comment-item__content">
      <div class="ph-comment-item__author">{{ comment.author_name }}</div>

      <div class="ph-comment-item__date">
        <ph-tooltip
          class="item"
          effect="dark"
          :content="localTime(comment.date_gmt)"
          placement="top"
        >
          <span>{{ humanTime(comment.date_gmt) }}</span>
        </ph-tooltip>
        <slot name="date"></slot>
      </div>
      <PrivateIconDash class="ph-comment-item__private" :comment="comment" />

      <div class="ph-comment-item__edit" style="margin-top: 5px" v-if="edit">
        <ph-editor
          :contentParent.sync="comment.content.rendered"
          :focus="edit"
          :placeholder="__('Enter Comment Text', 'project-huddle')"
        ></ph-editor>
        <div style="margin-top: 5px">
          <ph-button
            size="small"
            type="primary"
            @click="
              $emit('edit');
              edit = false;
            "
            >{{ __("Save", "project-huddle") }}</ph-button
          >
          <ph-button type="text" @click="edit = false">Cancel</ph-button>
        </div>
        <slot name="edit"></slot>
      </div>

      <div
        v-else
        class="ph-comment-item__text"
        v-html="comment.content.rendered"
      ></div>

      <div
        class="ph-comment-item__attachments"
        v-if="comment.attachment_ids && comment.attachment_ids.length"
      >
        <ph-comment-attachment
          class="ph-comment-item__attachment"
          v-for="id in comment.attachment_ids"
          :key="id"
          :id="id"
          @trash="trashAttachment"
        />
      </div>
      <slot name="after"></slot>
    </div>

    <div class="ph-comment-item__controls" v-if="!edit && canEdit">
      <ph-tooltip
        class="item"
        effect="dark"
        :content="__('Edit', 'project-huddle')"
        placement="top"
        :open-delay="250"
        @click.native="edit = !edit"
      >
        <i class="el-icon-edit ph-icon"></i>
      </ph-tooltip>
      <ph-tooltip
        class="item"
        effect="dark"
        :open-delay="250"
        :content="__('Trash', 'project-huddle')"
        placement="top"
      >
        <i class="el-icon-delete ph-icon" @click="$emit('trash')"></i>
      </ph-tooltip>
      <slot name="controls"></slot>
    </div>
  </div>
</template>

<script>
import { get } from "vuex-pathify";
import Avatar from "@app/components/ui/avatar";
import _get from "lodash.get";
import time from "@app/mixins/time";
import { Tooltip, Button } from "element-ui";
import Editor from "@app/components/ui/AdminEditor";
import Attachment from "@app/components/threads/comment-attachment";
import request from "@app/mixins/request";
import PrivateIconDash from "@app/components/ui/shared/PrivateIconDash";

export default {
  mixins: [time, request],

  data() {
    return {
      edit: false,
    };
  },

  components: {
    "ph-avatar": Avatar,
    "ph-tooltip": Tooltip,
    "ph-editor": Editor,
    "ph-button": Button,
    "ph-comment-attachment": Attachment,
    PrivateIconDash,
  },

  props: {
    comment: Object,
  },

  computed: {
    canEdit() {
      return this.me && this.me.id === this.comment.author;
    },

    user() {
      return {
        name: _get(this, "comment.author_name") || "User",
        avatar_urls: _get(this, "comment.author_avatar_urls"),
      };
    },
  },

  methods: {
    trashAttachment(media) {
      this.$confirm(
        this.__(
          "Are you sure you want to permanently delete this attachment?",
          "project-huddle"
        ),
        this.__("Are you sure?", "project-huddle"),
        {
          confirmButtonText: this.__("Yes", "project-huddle"),
          cancelButtonText: this.__("Cancel", "project-huddle"),
          type: "warning",
          center: true,
        }
      )
        .then(() => {
          this.comment.attachment_ids = _.without(
            this.comment.attachment_ids,
            media.id
          );

          // trash it
          this.$trash({
            url: _get(media, "_links.self.0.href") + "?force=true",
          });

          this.$update({
            url: _get(this.comment, "_links.self.0.href"),
            data: {
              attachment_ids: this.comment.attachment_ids,
            },
          });

          this.$message.success(this.__("Deleted", "project-huddle"));
        })
        .catch((err) => {
          if ("cancel" !== err) {
            console.error(err);
            this.$message.error(
              this.__("Could not delete the attachment.", "project-huddle")
            );
          }
        });
    },

    is_accessible() {
      var auth_user = localStorage.getItem("ph_authorization");
      var auth_user_role = localStorage.getItem("ph_user_role");
      var ph_accessible = parseInt( PH_Settings.ph_check_private_comment_access ); 
      
      if( ph_accessible ) {
        return true;
      } else if(auth_user == null || auth_user_role == null) {
        return false;
      }
      
      var accessible = PH_Settings.private_comment_access; 

      if (/\s/.test(auth_user_role)) {
        auth_user_role = auth_user_role
          .split(" ")
          .join("_")
          .toLowerCase();
        if (auth_user_role === "project_administrator") {
          auth_user_role = "project_admin";
        }
      } else {
        auth_user_role = auth_user_role.toLowerCase();
      }

      if (accessible.includes(auth_user_role)) {
        return true;
      }
      return false;
    },
  },
};
</script>

<style lang="scss">
@import "@sass/global/_mixins.scss";
.ph-comment-item {
  padding: 0 20px 25px 0;
  word-break: break-word;
  position: relative;
  margin-right: 15px;
  font-size: 14px;
  line-height: 1.4em;
  display: flex;

  &__attachments {
    margin: 0 -7px;
    display: flex;
    flex-wrap: wrap;
  }
  &__attachment {
    margin: 10px 7px 5px;
  }

  &__text {
    word-break: break-word;
    @include editor-styles;
  }

  &__avatar {
    flex: 0 0 40px;
  }
  &__content {
    flex: 1 1 auto;
  }
  &__controls {
    flex: 0 0 auto;
    opacity: 0;
    transition: opacity 0.35s ease;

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

  &:hover .ph-comment-item__controls {
    opacity: 1;
  }

  &__author {
    font-weight: bold;
    font-size: 13px;
    color: #51595f;
    display: inline-block;
    margin-right: 5px;
    margin-bottom: 5px;
  }
  &__date {
    color: #b1b1b1;
    font-size: 12px;
    line-height: 20px;
    display: inline-block;
  }
  &__private {
    line-height: 20px;
    display: inline-block;
    svg {
      margin-bottom: -3px;
    }
  }
  &__text {
    color: #51595f;
  }
}
</style>
