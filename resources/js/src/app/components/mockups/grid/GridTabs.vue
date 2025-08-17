<template>
  <div>
    <div class="sm:ph-hidden">
      <div class="ph-relative">
        <select
          aria-label="Selected tab"
          v-model="selected"
          class="ph-mt-1 ph-appearance-none ph-bg-gray-700 ph-text-white ph-block ph-w-full ph-pl-4 ph-pr-10 ph-py-3 ph-text-base ph-leading-6 ph-border-gray-300 focus:ph-outline-none focus:ph-shadow-outline-blue focus:ph-border-blue-300 sm:ph-text-sm sm:ph-leading-5 ph-transition ph-ease-in-out ph-duration-150"
        >
          <option v-for="(tab, key) in tabs" :key="key" :value="key">{{ tab }}</option>
        </select>
        <div
          class="ph-pointer-events-none ph-absolute ph-inset-y-0 ph-right-0 ph-flex ph-items-center ph-px-2 ph-text-gray-400"
        >
          <feather type="chevron-down" class="ph-w-5 ph-h-5" />
        </div>
      </div>
    </div>
    <div class="ph-hidden sm:ph-block">
      <div class="ph-border-b ph-border-gray-800">
        <nav class="ph--mb-px ph-flex">
          <a
            v-for="(tab, key, index) in tabs"
            :key="key"
            href="#"
            :data-cy="`tab-${key}`"
            @click.prevent="selected = key"
            :class="[index > 0 ? 'ph-ml-12' : '', selected === key ? 'ph-border-white ph-text-white focus:ph-text-white focus:ph-border-white' : 'ph-text-gray-500 ph-border-transparent hover:ph-text-white hover:ph-border-gray-300 focus:ph-text-white focus:ph-border-gray-300']"
            class="ph-flex ph-items-center ph-uppercase ph-transition-colors ph-transition-border ph-duration-500 ph-text-sm ph-tracking-widest ph-whitespace-no-wrap ph-py-6 ph-px-1 ph-border-b-2 ph-font-medium ph-leading-5 focus:ph-outline-none"
          >
            {{ tab }}
            <span class="ph-opacity-75 ph-ml-1">({{ count(key) }})</span>
          </a>
        </nav>
      </div>
    </div>
  </div>
</template>

<script>
import Image from "@models/Image";
import { sync } from "vuex-pathify";

export default {
  data() {
    return {
      tabs: {
        all: this.__("All", "project-huddle"),
        approved: this.__("Approved", "project-huddle"),
        unapproved: this.__("Unapproved", "project-huddle")
      }
    };
  },
  computed: {
    selected: sync("ui/grid@filter"),
    all() {
      return Image.query().count();
    },
    approved() {
      return Image.query()
        .where("approved", true)
        .count();
    },
    unapproved() {
      return Image.query()
        .where("approved", false)
        .count();
    }
  },
  methods: {
    count(key) {
      return this[key];
    }
  }
};
</script>
