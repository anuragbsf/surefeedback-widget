<template>
  <div v-if="edit">
    <Editor
      data-cy="editor"
      class="ph-bg-gray-800 ph-text-gray-200 ph-p-6 ph-rounded-sm ph-max-w-xl"
      :content.sync="content"
      :controls="false"
      :default="description"
      :placeholder="__('Enter a description', 'project-huddle')"
      ref="editor"
    />
    <ph-button
      class="ph-button ph-bg-primary ph-text-white hover:ph-bg-primary hover:ph-opacity-75"
      size="small"
      data-cy="save-button"
      @click.native.prevent="update"
      >{{ __("Save", "project-huddle") }}</ph-button
    >
    <ph-button
      type="text"
      size="small"
      data-cy="cancel-button"
      :text="true"
      @click.native.prevent="edit = false"
      >{{ __("Cancel", "project-huddle") }}</ph-button
    >
  </div>
  <div
    v-else-if="canEdit && !hasDescription"
    @click="toggleEdit"
    class="ph-border-2 ph-cursor-pointer ph-border-dashed ph-border-gray-300 ph-opacity-50 hover:ph-opacity-100 ph-rounded-md ph-px-6 ph-py-4 ph-text-gray-200 ph-text-lg ph-inline-block ph-mb-6"
  >
    {{ __("Add an intro or description.", "project-huddle") }}
  </div>
  <div
    class="ph-text-gray-600 ph-text-lg ph-max-w-xl editor-content"
    v-else-if="hasDescription"
    v-html="description"
    @click="toggleEdit"
  ></div>
</template>

<script>
import Editor from "@app/components/ui/shared/Editor";
import Button from "@app/components/ui/shared/Button";

export default {
  components: {
    Editor,
    "ph-button": Button,
  },
  props: {
    mockup: Object,
  },
  data() {
    return {
      edit: false,
      content: "",
    };
  },
  mounted() {
    this.content = this?.mockup?.content?.rendered;
  },
  computed: {
    canEdit() {
      return this.me?.capabilities?.["edit_ph-projects"];
    },
    hasDescription() {
      return (
        this.description &&
        this.description !== "<p></p>" &&
        this.description !== "</p>\n"
      );
    },
    description: {
      get() {
        return this?.mockup?.content?.rendered;
      },
      set(content) {
        this.mockup?.$update({
          content: {
            rendered: content,
          },
        });
      },
    },
  },
  watch: {
    edit(val) {
      this.$nextTick(() => {
        this.$refs.editor.focus();
      });
    },
  },
  methods: {
    toggleEdit() {
      if (this.canEdit) {
        this.edit = !this.edit;
      }
    },
    async update() {
      this.description = this.content;
      this.edit = false;

      try {
        await this.$http.patch(this.mockup.linked("self").href, {
          data: {
            content: this.content,
          },
        });
      } catch (e) {
        this.$error(e);
        return;
      }

      this.content = false;
      this.$notification({
        text: this.__("Saved", "project-huddle"),
        type: "success",
        duration: 5000,
      });
    },
  },
};
</script>
