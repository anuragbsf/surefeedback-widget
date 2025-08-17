<template>
  <CommentsList
    :class="{'ph-util-has-more': hasMore}"
    ref="container"
    :comments="thread.comments"
    :hasMore="hasMore"
    :fetching="fetching"
    @top="more"
  >
    <template v-for="(comment, index) in thread.comments">
      <CommentItemMinimal
        v-if="isMinimal(comment)"
        :key="comment.id"
        :comment="comment"
        class="last:ph-mb-0"
        :class="isMinimal(thread.comments[index+1]) ? 'ph-mb-3': 'ph-mb-8'"
      />
      <CommentItem
        v-else
        :key="comment.id"
        :comment="comment"
        @update="save(comment, $event)"
        @trash="confirmTrash(comment)"
        :canEdit="canEdit(comment)"
        :canDelete="!!index && canEdit(comment)"
        :commentPrivate="thread.is_private"
        class="ph-mb-8 last:ph-mb-0"
      />
    </template>
  </CommentsList>
</template>

<script>
import Comment from "@models/Comment";
import CommentsList from "@app/components/ui/shared/CommentsList.vue";
import CommentItem from "@app/components/ui/shared/Comment.vue";
import CommentItemMinimal from "@app/components/ui/shared/CommentMinimal.vue";
import _get from "lodash.get";
import position from "@app/mixins/scroll-position";

// component registration
let { registerComponent } = ph.components;

export default registerComponent({
  name: "thread.commentsList",
  mixins: [position],

  components: {
    CommentsList,
    CommentItem,
    CommentItemMinimal
  },

  props: {
    thread: Object
  },

  data() {
    return {
      page: 1,
      totalPages: 0,
      fetching: false
    };
  },

  mounted() {
    this.totalPages = Math.ceil(
      this.thread.activity_count / this.thread.comments.length
    );
  },

  computed: {
    comments() {
      return Comment.query()
        .where("post", this.thread.id)
        .get();
    },
    hasMore() {
      if (this.fetching) {
        return true;
      }
      return this.page < this.totalPages;
    }
  },

  watch: {
    fetching(val) {
      this.$emit("update:fetching", val);
    }
  },

  methods: {
    isMinimal(comment) {
      return !_.contains(["ph_comment", "comment"], _get(comment, "type"));
    },

    canEdit(comment) {
      return !!(
        comment.id &&
        comment.author === _get(this, "$store.state.entities.users.me.id")
      );
    },

    save(comment, content, notify = true) {
      let old = comment.content;

      Comment.update({
        where: comment.id,
        data: {
          content: {
            rendered: content
          }
        }
      });

      this.$store
        .dispatch("entities/comments/patch", {
          comment,
          data: {
            content
          }
        })
        .then(() => {
          notify &&
            this.$notification({
              text: this.__("Comment updated.", "project-huddle"),
              action: this.__("Undo", "project-huddle"),
              actionType: "danger",
              link: () => {
                this.save(comment, old.rendered, false);
              },
              duration: 5000
            });
        });
    },

    confirmTrash(comment) {
      this.$store.commit("ui/SET_DIALOG", {
        name: "dialog",
        title: this.__("Are you sure?", "project-huddle"),
        model: comment,
        message:
          "<p>" +
          this.__(
            "Are you sure you want to trash this comment?",
            "project-huddle"
          ) +
          "</p>",
        success: this.trash
      });
    },

    trash(comment, notify = true) {
      Comment.delete(comment.id);
      this.$store.dispatch("entities/comments/trash", comment).then(() => {
        notify &&
          this.$notification({
            text: this.__("Comment trashed.", "project-huddle"),
            action: this.__("Undo", "project-huddle"),
            actionType: "danger",
            link: () => {
              this.untrash(comment);
            },
            duration: 5000
          });
      });
    },

    untrash(comment) {
      this.$store.dispatch("entities/comments/patch", {
        comment,
        data: {
          status: "untrash"
        }
      });
    },

    more(e) {
      if (!this.hasMore || this.fetching) {
        return;
      }

      this.fetching = true;
      this.page++;

      this.$http
        .get("/comments", {
          params: {
            post: this.thread.id,
            per_page: 20,
            page: this.page
          }
        })
        .then(([data, type, xhr]) => {
          this.saveScrollPosition(this.$refs.container.$el);
          Comment.insertOrUpdate({
            data
          }).then(() => this.restoreScrollPosition(this.$refs.container.$el));
          this.totalPages = parseInt(xhr.getResponseHeader("X-WP-TotalPages"));
        })
        .finally(() => (this.fetching = false));
    }
  }
});
</script>