<template>
  <div class="ph-p-3" :class="classes">
    <div class="ph-font-bold ph-leading-normal ph-mb-1" v-if="$slots.title">
      <slot name="title" />
    </div>

    <slot />
    <div class="ph-leading-normal ph-mb-1 litespeed-note" v-if="displayNote">
      {{__('Note: If you have added the cache exclusions, ignore this message.', 'project-huddle')}}
    </div>
  </div>
</template>

<script>
export default {
  props: {
    type: {
      type: String,
      default: "info"
    },
    contact: Boolean,
    link: String,
    note: String
  },
  computed: {
    classes() {

      switch (this.type) {
        case "warning":
          return "ph-bg-orange-100 ph-text-orange-800 ph-border-orange-300 ph-border ph-rounded";
          break;
        case "error":
          return "ph-bg-red-100 ph-text-red-800 ph-border-red-300 ph-border ph-rounded";
          break;
        default:
          return "ph-bg-gray-100 ph-text-gray-800 ph-border-gray-300 ph-border ph-rounded";
          break;
      }
    },
    displayNote() {   
      if( undefined == this.note || "common" == this.note ){
        return false;
      }
      return true;
    }
  },
  methods: {
  }
};
</script>

<style scoped>
.button-bottom{
  margin-bottom: 7px;
}
.litespeed-note {
  font-style: italic;
}
.button-warning,
.button-warning:hover,
.button-warning:focus,
.button-warning:active {
  color: #9c4121;
  border-color: #9c4121;
  background: #ffffff;
}
.button-error,
.button-error:hover,
.button-error:focus,
.button-error:active {
  color: #9b2b2b;
  border-color: #9b2b2b;
  background: #fff;
}
</style>