<template>
  <div class="ph-dropdown__wrap ph-relative ph-cursor-pointer">
    <div class="ph-z-40" @click.stop.prevent="isOpen = !isOpen">
      <slot name="trigger" />
    </div>
    <transition name="ph-fade">
      <div
        v-if="isOpen"
        class="ph-dropdown__menu ph-absolute ph-p-t-12 ph-mb-3 ph-z-50"
        style="max-width: 200px;"
        :class="dropdownClasses"
      >
        <div
          class="ph-dropdown__items ph-p-5 ph-shadow-md ph-relative ph-text-sm ph-z-50 ph-bg-white"
          ref="dropdown"
          :class="classes"
        >
          <slot />
        </div>
      </div>
    </transition>
  </div>
</template>
<script>
import _get from "lodash.get";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "shared.dropdown",
  props: {
    placement: {
      type: String,
      default: "bottom-left"
    },
    open: {
      type: Boolean,
      default: false
    },
    classes: {
      type: String
    }
  },

  data() {
    return {
      isOpen: false,
      dropdownClasses: {
        "ph-right-0": _.contains(["bottom-right", "top-right"], this.placement),
        "ph-left-0": _.contains(["bottom-left", "top-left"], this.placement),
        "ph-pt-2": _.contains(["bottom-left", "bottom-right"], this.placement),
        "ph-bottom-0 ph-pb-6": _.contains(
          ["top-left", "top-right"],
          this.placement
        )
      }
    };
  },

  watch: {
    isOpen(val) {
      this.$emit("update:open", val);
    },
    open(val) {
      this.isOpen = val;
    }
  },

  mounted() {
    this.isOpen = this.open;
    jQuery(this.$el.ownerDocument).on("click", this.maybeClose);
    if (_get(ph, ["parent"])) {
      ph.parent.document.on("click", () => {
        this.isOpen = false;
      });
    }
  },

  methods: {
    // Don't do anything if the click came form the element or within it.
    maybeClose(e) {
      if (this.$el.contains(e.target)) {
        return;
      }
      this.isOpen = false;
    }
  }
});
</script>