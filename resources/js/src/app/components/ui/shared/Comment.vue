<template>
  <div v-if="!comment.is_private || ( comment.is_private && is_accessible())" class="ph-comment-item ph-flex ph-group" data-cy="comment">
    <div class="ph-mr-5 ph-w-12 ph-h-12" ref="avatar">
      <UserAvatar :size="96" :user="user" />
    </div>
    <div class="ph-comment-content ph-flex-1" ref="content">
      <div class="ph-comment-content__header ph-flex ph-items-baseline ph-mb-2">
        <strong
          class="ph-font-bold ph-mr-2 ph-block ph-leading-none"
          ref="author-name"
        >{{ comment.author_name }}</strong>

        <Tooltip class="ph-text-sm ph-text-gray-700 ph-leading-none">
          <template #reference>
            <span>{{ humanTime(comment.date_gmt) }}</span>
          </template>
          {{ localTime(comment.date_gmt)}}
        </Tooltip>

        <div
          v-if="!isEditing"
          class="ph-opacity-0 group-hover:ph-opacity-100 ph-transition-opacity ph-transition-250 ph-ml-auto ph-flex ph-items-center ph-justify-end ph-mr-2"
        >
          <Tooltip
            data-cy="edit-icon"
            class="ph-edit-comment ph-text-gray-500 ph-mx-1 ph-cursor-pointer"
            v-if="canEdit"
            @click.native="isEditing = !isEditing"
          >
            <template #reference>
              <!--prettyhtml-ignore-->
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-edit-2">
              <polygon points="16 3 21 8 8 21 3 21 3 16 16 3" />
            </svg>
            </template>
            {{ __('Edit', 'project-huddle') }}
          </Tooltip>

          <Tooltip
            v-if="canDelete"
            data-cy="delete-icon"
            class="ph-delete-comment ph-text-gray-500 ph-mx-1 ph-cursor-pointer"
            @click.native="$emit('trash')"
          >
            <template #reference>
              <!--prettyhtml-ignore-->
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-trash">
                <polyline points="3 6 5 6 21 6" />
                <!--prettyhtml-ignore-->
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
            </template>
            {{ __('Trash', 'project-huddle') }}
          </Tooltip>
        </div>
        <PrivateIcon :comment="comment" />
      </div>

      <div class="ph-comment-item__edit ph-mb-3" v-if="isEditing">
        <Editor
          data-cy="editor"
          class="ph-bg-gray-200 ph-p-4 ph-rounded-sm"
          :content.sync="content"
          :controls="false"
          :default="comment.content.rendered"
          :placeholder="__('Enter comment text', 'project-huddle')"
          ref="editor"
        ></Editor>
        <ph-button
          class="ph-button ph-bg-primary ph-text-white"
          size="small"
          data-cy="save-button"
          @click.native.prevent="update"
        >{{ __('Save', 'project-huddle') }}</ph-button>
        <ph-button
          class="ph-button ph-bg-transparent ph-text-gray-600"
          size="small"
          data-cy="cancel-button"
          :text="true"
          @click.native.prevent="isEditing = false"
        >{{ __('Cancel', 'project-huddle') }}</ph-button>
      </div>

      <div v-else class="ph-comment-item__text editor-content" v-html="comment.content.rendered"></div>
    </div>
  </div>
</template>
<script>
import UserAvatar from "@app/components/ui/shared/UserAvatar";
import Tooltip from "@app/components/ui/shared/Tooltip";
import Editor from "@app/components/ui/shared/Editor";
import PrivateIcon from "@app/components/ui/shared/PrivateIcon";
import Button from "@app/components/ui/shared/Button";
import time from "@app/mixins/time";
import _get from "lodash.get";
let { registerComponent } = ph.components;

export default registerComponent({
  name: "shared.comment",
  mixins: [time],
  data() {
    return {
      isEditing: false,
      content: ""
    };
  },

  props: {
    comment: Object,
    edit: {
      type: Boolean,
      default: false
    },
    canEdit: {
      type: Boolean,
      default: false
    },
    canDelete: {
      type: Boolean,
      default: false
    }
  },

  components: {
    "ph-button": Button,
    Editor,
    UserAvatar,
    Tooltip,
    PrivateIcon
  },

  mounted() {
    this.isEditing = this.edit;
  },

  watch: {
    edit(val) {
      this.isEditing = val;
    },
    isEditing(val) {
      this.$emit("update:edit", val);
    }
  },

  computed: {
    user() {
      return {
        name: _get(this, "comment.author_name") || "User",
        avatar_urls: _get(this, "comment.author_avatar_urls")
      };
    }
  },

  methods: {
    update(val) {
      this.$emit("update", this.content);
      this.isEditing = false;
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

  }
});
</script>