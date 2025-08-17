<template>
  <div>
    <div class="ph-edit-title-wrapper" v-if="edit">
      <component
        v-if="edit"
        :is="tag"
        ref="content"
        class="ph-edit-content"
        @keyup.enter="submit"
        v-focus
        contenteditable="true"
        v-html="valueLocal"
      ></component>
      <Button size="small" type="primary" @click="submit" data-cy="set">Set</Button>
      <Button size="small" type="plain" @click="cancel" data-cy="cancel">Cancel</Button>
    </div>
    <component v-else :is="tag" v-html="valueLocal" @click="edit = true" :class="className"></component>
  </div>
</template>

<script>
import { Button } from "element-ui";

export default {
  props: {
    value: String,
    tag: {
      type: String,
      default: "p"
    },
    className: {
      type: String
    }
  },

  data() {
    return {
      edit: false,
      valueLocal: this.value
    };
  },

  components: {
    Button
  },

  watch: {
    value: function() {
      this.valueLocal = this.value;
    }
  },

  methods: {
    cancel() {
      this.edit = false;
    },
    submit() {
      this.edit = false;
      this.valueLocal = this.$refs.content.innerText;
      this.$emit("update", this.valueLocal);
    }
  },

  directives: {
    focus: {
      inserted(el) {
        el.focus();
      }
    }
  }
};
</script>

<style lang="scss">
.ph-edit-title-wrapper {
  margin-bottom: 20px;
}
.ph-edit-content {
  background: #f3f3f3;
  padding: 20px;

  &:focus,
  &:active {
    outline: none;
  }
}
</style>
