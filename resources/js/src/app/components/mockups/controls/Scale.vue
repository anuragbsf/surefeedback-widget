<template>
  <div class="ph-w-36 ph-text-center ph-text-white ph-opacity-75" v-if="project.zoom">
    <div class="ph-font-bold ph-text-sm ph-text-dark-gray-400">{{ percent }}</div>
    <div class="ph-flex ph-items-center ph-justify-between ph-my-1">
      <div
        class="ph-w-6 ph-h-6 ph-cursor-pointer ph-m-1 ph-text-dark-gray-400 ph-rounded-full ph-flex ph-items-center ph-justify-center"
        @click="zoomIn"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M10 20C15.5228 20 20 15.5228 20 10C20 4.47715 15.5228 0 10 0C4.47715 0 0 4.47715 0 10C0 15.5228 4.47715 20 10 20ZM10 5C10.5523 5 11 5.44772 11 6V9H14C14.5523 9 15 9.44771 15 10C15 10.5523 14.5523 11 14 11H11V14C11 14.5523 10.5523 15 10 15C9.44771 15 9 14.5523 9 14V11H6C5.44772 11 5 10.5523 5 10C5 9.44771 5.44772 9 6 9H9V6C9 5.44772 9.44771 5 10 5Z"
          />
        </svg>
      </div>
      <div
        class="ph-w-6 ph-h-6 ph-cursor-pointer ph-m-1 ph-text-dark-gray-400 ph-rounded-full ph-flex ph-items-center ph-justify-center"
        @click="zoomOut"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M20 10C20 15.5228 15.5228 20 10 20C4.47715 20 0 15.5228 0 10C0 4.47715 4.47715 0 10 0C15.5228 0 20 4.47715 20 10ZM6 9C5.44772 9 5 9.44771 5 10C5 10.5523 5.44772 11 6 11H14C14.5523 11 15 10.5523 15 10C15 9.44771 14.5523 9 14 9H6Z"
          />
        </svg>
      </div>
    </div>
    <div
      v-if="scale !== 1"
      class="ph-text-sm ph-cursor-pointer ph-text-dark-gray-400"
      @click="reset"
    >Reset</div>
  </div>
</template>

<script>
export default {
  computed: {
    scale() {
      return this.$store.get("ui/scale");
    },
    percent() {
      return Math.round(this.scale * 100) + "%";
    }
  },
  methods: {
    reset() {
      this.$store.set("ui/scale", 1);
    },
    zoomIn() {
      this.$store.set("ui/scale", this.$store.get("ui/scale") + 0.1);
    },
    zoomOut() {
      this.$store.set("ui/scale", this.$store.get("ui/scale") - 0.1);
    }
  }
};
</script>