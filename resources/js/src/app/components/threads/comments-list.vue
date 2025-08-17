<template>
  <div class="ph-task__comments">
    <slot name="header"></slot>
    <div class="ph-comment-text-wrapper" ref="commentsContainer" @scroll="scrollHandler">
      <slot>
        <div class="ph-comment-text">
          <template v-for="comment in comments">
            <ph-comment-item-minimal
              v-if="isMinimal(comment)"
              :key="comment.id"
              :comment="comment"
              @trash="maybeTrashComment(comment)"
            ></ph-comment-item-minimal>
            <ph-comment-item
              v-else
              :key="comment.id"
              :comment="comment"
              @edit="editComment(comment)"
              @trash="maybeTrashComment(comment)"
            ></ph-comment-item>
          </template>
          <template v-if="emptyText && (!comments || !comments.length)">
            <div class="ph-comments-empty">
              <i class="el-icon-chat-dot-square"></i>
              {{ __('No replies', 'project-huddle') }}
            </div>
          </template>
        </div>
      </slot>
    </div>
    <slot name="footer"></slot>
  </div>
</template>
<script>
import Comment from "@app/services/api/comment";
import CommentItem from "./comment-item";
import CommentItemMinimal from "./comment-item-minimal";
import phAjax from "@app/store/ajax/ph-ajax";

export default {
  components: {
    "ph-comment-item": CommentItem,
    "ph-comment-item-minimal": CommentItemMinimal
  },

  filters: {
    reverse: function(array) {
      return array.slice().reverse();
    }
  },

  props: {
    comments: Array,
    emptyText: {
      type: Boolean,
      default: true
    },
    fetching: Boolean
  },

  mounted() {
    jQuery(this.$refs.commentsContainer).on(
      "scroll",
      _.debounce(this.scrollHandler, 350)
    );
  },

  // watch: {
  //   comments(val, prevVal) {
  //     if (val && val > prevVal && !this.fetching) {
  //       this.$nextTick(() => {
  //         this.scrollBottom();
  //       });
  //     }
  //   }
  // },

  methods: {
    scrollHandler(e) {
      if (jQuery(this.$refs.commentsContainer).scrollTop() < 250) {
        this.$emit("top");
      }
    },

    scrollBottom() {
      jQuery(this.$refs.commentsContainer).scrollTop(
        this.$refs.commentsContainer.scrollHeight
      );
    },

    editComment(comment) {
      jQuery.ajax(
        _.defaults(
          {
            url: comment._links.self[0].href,
            method: "PATCH",
            data: {
              content: comment.content.rendered
            },
            success: (data, textStatus, request) => {
              this.$message.success(this.__("Updated!", "project-huddle"));
            },
            error: (a, b, c) => {
              this.$message.error(
                this.__("Hmmm... something went wrong.", "project-huddle")
              );
            }
          },
          phAjax
        )
      );
    },

    maybeTrashComment(comment) {
      this.$confirm(
        this.__(
          "Are you sure you want to trash this comment?",
          "project-huddle"
        ),
        "Warning",
        {
          confirmButtonText: this.__("Yes", "project-huddle"),
          cancelButtonText: this.__("Cancel", "project-huddle"),
          type: "warning",
          center: true
        }
      )
        .then(() => {
          this.trashComment(comment);
        })
        .catch(() => {
          return false;
        });
    },

    trashComment(comment) {
      let i = _.indexOf(this.comments, comment);
      this.comments.splice(i, 1);

      jQuery.ajax(
        _.defaults(
          {
            url: comment._links.self[0].href,
            method: "DELETE",
            success: (data, textStatus, request) => {
              this.$message.success(this.__("Trashed!", "project-huddle"));
            },
            error: (a, b, c) => {
              this.$message.error(
                this.__("Hmmm... something went wrong.", "project-huddle")
              );
            }
          },
          phAjax
        )
      );
    },

    isMinimal(comment) {
      return comment.type && comment.type !== "ph_comment";
    }
  }
};
</script>

<style lang="scss">
@import "@sass/global/_mixins.scss";
.ph-comments-empty {
  text-align: center;
  opacity: 0.5;
}
.ph-task__comments {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  .ph-comment-text-wrapper {
    overflow: auto;
    margin: 20px 0;
    min-height: 33px;
    @include scrollbar;
  }
}
</style>