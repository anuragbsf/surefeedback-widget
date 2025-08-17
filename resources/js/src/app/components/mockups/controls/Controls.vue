<template>
  <div class="ph-absolute ph-top-0 ph-right-0 ph-left-0 ph-select-none">
    <Scale class="ph-absolute ph-top-0 ph-right-0 ph-p-8" data-cy="zoom" />
    <template v-if="navigate">
      <PrevButton
        class="ph-hidden sm:ph-flex"
        data-cy="prev-image"
        @click.prevent.native="next"
        :show.sync="show.next"
      />
      <NextButton
        class="ph-hidden sm:ph-flex"
        data-cy="next-image"
        @click.prevent.native="previous"
        :show.sync="show.prev"
      />
    </template>
  </div>
</template>

<script>
import Image from "@models/Image";
import _get from "lodash.get";
import Scale from "./Scale";
import PrevButton from "./PrevButton";
import NextButton from "./NextButton";
import { get } from "vuex-pathify";

export default {
  components: {
    Scale,
    PrevButton,
    NextButton,
  },
  data() {
    return {
      show: {
        next: false,
        prev: false,
      },
    };
  },
  computed: {
    image() {
      return Image.query()
        .where("slug", _get(this, "$route.params.slug"))
        .first();
    },
    grid: get("ui/grid@open"),
    navigate() {
      return Image.query().count() > 1;
    },
  },

  mounted() {
    this.tease();
  },

  watch: {
    grid(val) {
      !val && this.tease();
    },
  },

  methods: {
    tease() {
      this.show.next = this.show.prev = true;
      _.delay(() => {
        this.show.next = this.show.prev = false;
      }, 1000);
    },
    next() {
      Image.dispatch("next");
    },
    previous() {
      Image.dispatch("previous");
    },
  },
};
</script>