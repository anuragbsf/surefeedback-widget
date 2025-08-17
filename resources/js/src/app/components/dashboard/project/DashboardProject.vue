<template>
  <div class="ph-max-w-screen-lg ph-mx-auto ph-px-4 sm:ph-px-6 lg:ph-px-8" v-loading="!project">
    <template v-if="project">
      <Header class="ph-mt-12" :project="project" />

      <div v-if="projectType === 'mockup'" class="ph-mt-12 ph-grid ph-grid-cols-4 ph-gap-12">
        <GridItem v-for="item in items" :item="item" :key="item.id" @click.native="open(item.id)" />
      </div>
      <div v-else class="ph-bg-white ph-shadow-md ph-overflow-hidden sm:ph-rounded-md ph-mt-12">
        <div class="ph-divide-y ph-divide-gray-200">
          <ListItem
            v-for="item in items"
            :item="item"
            :key="item.id"
            @click.native="open(item.id)"
          />
        </div>
      </div>
    </template>
    <Panel />
  </div>
</template>

<script>
import ListItem from "./parts/ListItem";
import GridItem from "./parts/GridItem";
import Header from "./parts/ProjectHeader";
import Panel from "./parts/ItemPanel";

import Mockup from "@models/Mockup";
import Website from "@models/Website";
import Page from "@models/Page";
import Image from "@models/Image";
import { get } from "vuex-pathify";

export default {
  components: {
    ListItem,
    GridItem,
    Panel,
    Header
  },
  mounted() {
    this.get();
  },
  computed: {
    component() {
      return this.projectType === "mockup" ? GridItem : ListItem;
    },
    projectType() {
      return this.$route.meta.type;
    },
    model() {
      return this.projectType === "website" ? Website : Mockup;
    },
    project() {
      return this.model
        .query()
        .whereId(parseInt(this.$route.params.id))
        .withAll()
        .first();
    },
    items() {
      return this.projectType === "website"
        ? this?.project?.pages || []
        : this?.project?.images || [];
    }
  },
  methods: {
    async get() {
      if (!this?.$route?.params?.id) {
        return;
      }
      let [data] = await this.model.dispatch("$get", {
        params: {
          id: this.$route.params.id
        },
        query: {
          _expand: {
            all: "all"
          }
        }
      });
      this.model.insertOrUpdate({
        data
      });
    },
    open(id) {
      this.$router.push({
        name: this.projectType + ":item",
        params: { itemId: id }
      });
    }
  }
};
</script>