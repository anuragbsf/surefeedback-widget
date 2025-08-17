<template>
  <transition name="ph-fade">
    <div class="ph-select-none" v-if="image && image.id">
      <div
        class="ph-fixed ph-top-0 ph-right-0 ph-left-0 ph-bottom-0 ph-bg-dark-gray-900"
        @click="image = {}"
      ></div>
      <div
        class="ph-absolute ph-z-50 ph-top-0 ph-bottom-0 ph-right-0 ph-left-0 ph-m-8 ph-bg-white ph-flex ph-items-stretch"
        v-loading="loading"
      >
        <div
          @click="image= {}"
          data-cy="versions-close"
          style="z-index:99999999999999;"
          class="ph-z-50 ph-p-2 ph-m-4 ph-cursor-pointer ph-rounded-full ph-bg-dark-gray-600 ph-absolute ph-top-0 ph-right-0 ph-text-gray-200 hover:ph-text-white ph-transition-colors ph-duration-200"
        >
          <feather type="x" class="ph-w-5 ph-h-5" style="display:block" />
        </div>
        <div
          style="min-width: 300px"
          class="ph-hidden lg:ph-flex ph-flex-col ph-w-auto ph-space-y-8 ph-mt-12 ph-text-gray-700"
        >
          <h4 class="ph-text-xl ph-mx-12 ph-font-bold">Versions</h4>
          <div class="ph-overflow-auto">
            <div class="ph-mb-12">
              <VersionItem
                data-cy="version-item"
                @click.native="selected = version"
                class="ph-cursor-pointer"
                v-for="(version, index) in versions"
                :key="version.id"
                :number="index + 1"
                :version="version"
                :selected="version.id === selected.id"
                :current="current.id === version.id"
              />
            </div>
          </div>
        </div>
        <div
          class="ph-bg-dark-gray-700 ph-text-dark-gray-300 ph-flex-1 ph-flex ph-flex-col ph-relative"
        >
          <div class="lg:ph-hidden flex ph-mx-16 ph-my-6 ph-relative">
            <select
              v-model="selected_id"
              style="background-image: url('data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none'%3E%3Cpath d='M7 7l3-3 3 3m0 6l-3 3-3-3' stroke='%239fa6b2' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E')"
              class="ph-mt-1 ph-relative ph-appearance-none ph-bg-gray-700 ph-bg-opacity-25 ph-border ph-border-gray-700 ph-rounded ph-p-4 ph-block ph-w-full ph-pl-3 ph-pr-10 ph-py-2 ph-text-base ph-leading-6 ph-border-gray-300 focus:ph-outline-none focus:ph-shadow-outline-blue focus:ph-border-blue-300 sm:ph-leading-5"
            >
              <VersionOption
                v-for="(version, index) in versions"
                :key="version.id"
                :number="index + 1"
                :version="version"
                :value="version.id"
              />
            </select>
            <feather
              type="chevron-down"
              size="18"
              class="ph-absolute ph-inset-y-0 ph-right-0 ph-p-3 ph-text-gray-300"
            />
          </div>
          <div class="ph-px-16 ph-py-6 ph-text-2xl ph-font-medium ph-hidden lg:ph-block">
            <div
              data-cy="version-indicator"
              v-if="selected.id == current.id"
              class="ph-relative ph-inline-flex ph-items-center ph-px-4 ph-py-2 ph-rounded-md ph-border-dark-gray-500 ph-text-gray-500 ph-border ph-text-sm ph-leading-5 ph-font-medium"
            >{{ __('Current Version', 'project-huddle') }}</div>
            <ViewSwitcher data-cy="version-view-switcher" :mode.sync="mode" v-else />
          </div>

          <template v-for="(version, index) in versions">
            <VersionImage
              data-cy="version-image"
              v-if="version.id === selected.id"
              :key="version.id"
              class="ph-mx-16"
              :image="selected"
              :current="current"
              :versionNumber="index + 1"
              :mode="current.id === version.id ? 'view' : mode"
            />
          </template>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
import Version from "@models/Version";

import VersionItem from "./VersionItem";
import VersionOption from "./VersionOption";
import VersionImage from "./VersionImage";
import ViewSwitcher from "./VersionViewSwitcher";

import { sync } from "vuex-pathify";

export default {
  components: {
    VersionItem,
    VersionOption,
    ViewSwitcher,
    VersionImage
  },

  data() {
    return {
      mode: "view",
      selected: {},
      selected_id: 0,
      current: {},
      loading: true
    };
  },

  computed: {
    image: sync("ui/versions"),
    versions() {
      return Version.query()
        .where("parent", this.image.id)
        .orderBy("date", "asc")
        .get();
    },
    lastVersion() {
      return this.versionSet.last();
    }
  },

  watch: {
    image(val) {
      if (val && val.id) {
        this.fetch();
      }
    },
    selected_id(id) {
      this.selected = Version.find(id);
    },
    selected(version) {
      if (version) {
        this.selected_id = version.id;
      }
    }
  },

  methods: {
    date(version) {
      return date(version.date_gmt);
    },
    time(version) {
      return time(version.date_gmt);
    },
    async fetch() {
      this.loading = true;
      let [data] = await this.$http.get(
        `/mockup-image/${this.image.id}/versions`,
        {
          params: {
            _embed: "wp:featuredmedia"
          }
        }
      );
      if (data) {
        Version.insertOrUpdate({ data });
        let image = this.image.$toJson();
        image.parent = this.image.id;
        Version.insertOrUpdate({ data: image });
      }
      this.loading = false;
      this.selected = this.image;
      this.current = this.image;
    }
  }
};
</script>