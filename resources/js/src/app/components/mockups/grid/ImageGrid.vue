<template>
  <transition name="ph-slide-up">
    <div
      v-if="show || loaded"
      v-show="show"
      class="ph-z-50 ph-flex ph-flex-col ph-fixed ph-top-0 ph-left-0 ph-right-0 ph-bottom-0 ph-bg-dark-gray-800"
    >
      <div
        @click="close"
        data-cy="close-grid"
        class="ph-absolute ph-z-40 ph-transition-opacity ph-duration-500 ph-right-0 ph-top-0 ph-flex ph-items-center ph-m-6 ph-text-white ph-rounded-full ph-bg-gray-800 ph-opacity-75 hover:ph-opacity-100 ph-p-1 ph-cursor-pointer"
      >
        <feather type="x" class="ph-w-6 ph-h-6 ph-block" />
      </div>

      <div class="ph-overflow-y-auto ph-scrollbar-min ph-p-8 ph-flex-1 ph-relative">
        <div class="ph-max-w-screen-2xl ph-mx-auto ph-flex ph-flex-col ph-min-h-full">
          <div class="ph-relative">
            <div
              class="ph-text-3xl ph-text-white ph-mb-6" v-html="mockup.title.rendered"
            >{{ mockup.title.rendered || __('Untitled', 'project-huddle' ) }}</div>
          </div>

          <Description :mockup="mockup" class="ph-mb-6 ph-max-w-4xl" />

          <div class="ph-mb-6">
            <GridTabs />
          </div>

          <transition-group
            v-if="images.length"
            class="ph-grid-wrapper ph-flex ph-justify-center sm:ph-justify-start ph-flex-wrap ph--mx-8"
            name="ph-shuffle-list"
            ref="sortable"
          >
            <ImageGridItem
              data-cy="grid-item"
              class="ph-image-grid-item ph-m-8 ph-text-white ph-w-64 ph-duration-300 ph-transition-opacity ph-transition-transform"
              v-for="(image, index) in images"
              :key="image.id"
              :index="index"
              :image="image"
              :id="image.id"
            />
          </transition-group>
          <div
            class="ph-text-gray-700 ph-text-xl ph-text-center ph-p-6 ph-h-full ph-flex-1 ph-flex ph-items-center ph-justify-center"
            v-else
          >
            <div>
              <div>
                <feather type="image" stroke-width="1.5" />
              </div>
              {{ __("None Found", 'project-huddle') }}
            </div>
          </div>
        </div>
      </div>
      <ControlBar :class="order" />
    </div>
  </transition>
</template>

<script>
import Mockup from "@models/Mockup";
import Image from "@models/Image";
import ImageGridItem from "./ImageGridItem";
import GridTabs from "./GridTabs";
import ControlBar from "./ControlBar";
import Description from "./Description";

import { get, sync } from "vuex-pathify";

export default {
  components: {
    ControlBar,
    Description,
    ImageGridItem,
    GridTabs
  },

  data() {
    return {
      loaded: false,
      isSorting: false,
      sortable: null
    };
  },

  computed: {
    filter: get("ui/grid@filter"),
    mockup() {
      return Mockup.query().first();
    },
    order() {
      return PH_Settings.toolbar_position === "top" ? "ph-order-first" : "";
    },
    images() {
      switch (this.filter) {
        case "unapproved":
          return Image.query()
            .where("approved", false)
            .with("threads")
            .orderBy("menu_order")
            .get();
          break;
        case "approved":
          return Image.query()
            .where("approved", true)
            .with("threads")
            .orderBy("menu_order")
            .get();
          break;
        default:
          return Image.query()
            .with("threads")
            .orderBy("menu_order")
            .get();
          break;
      }
    },
    show: sync("ui/grid@open")
  },

  mounted() {
    if (this.show) {
      this.loaded = true;
      var obj_ref = jQuery( this.$refs.sortable );

      if( Object.prototype.hasOwnProperty.call(obj_ref, "$el") ) {
         jQuery(this.$refs.sortable.$el)
          .sortable({
            items: ".ph-image-grid-item",
            forcePlaceholderSize: true,
            stop: async (e, ui) => {
              let ids = jQuery(this.$refs.sortable.$el).sortable("toArray");
              let images = Image.findIn(ids);
              let first_order = images[0].menu_order - 1;
              let order = {};
              images.forEach(image => {
                first_order++;
                order[image.id] = first_order;
                image.$update({
                  menu_order: first_order
                });
              });
              await this.$http.put(this.mockup.linked("self").href + "/reorder", {
                data: {
                  order
                }
              });
              this.$notification({
                text: this.__("Updated", "project-huddle"),
                type: "success",
                duration: 5000
              });
            }
          })
          .disableSelection();
      }
    }
  },

  watch: {
    // filter(val) {
    //   jQuery(this.$refs.sortable.$el).sortable(
    //     this.filter === "all" ? "enable" : "disable"
    //   );
    // },
    show(val) {
      if (val) {
        this.loaded = true;
      } else {
        if (!this.$route.params.slug) {
          let image = Image.query().first();
          this.$router.push({ name: "image", params: { slug: image.slug } });
        }
      }
    }
  },

  methods: {
    close() {
      let getDashboardPath = localStorage.getItem('getDashboardPath');
      if( PH_Settings.check_access_dashboard && PH_Settings.edit_link ) { 
        window.location.href = getDashboardPath ? getDashboardPath : PH_Settings.edit_link;
      }else if(getDashboardPath) {
        window.location.href = getDashboardPath;
      }else{
        this.show = false;
      }
      localStorage.removeItem('getDashboardPath');
    }
  }
};
</script>