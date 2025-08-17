<template>
  <i-frame
    ref="frame"
    styles="notifications"
    role="alert"
    data-cy="notifications"
    class="_ph-notifications"
    style="position: fixed;
    z-index: 2147483100 !important;
    width: 100%;
    max-width: 350px;"
    :style="position"
  >
    <Notifications :reverse="reverse" class="_ph-notification--wrapper" ref="wrapper">
      <div slot-scope="{ items }">
        <transition-group name="ph-notification">
          <notification v-for="(item, index) in items" :item="item" :key="item.id" v-bind:item_index="index"></notification>
        </transition-group>
      </div>
    </Notifications>
  </i-frame>
</template>

<script>
import Notification from "./Notification";
import iFrame from "@app/components/websites/iframe.vue";
import { EventBus } from "@app/utility/event-bus";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "notifications",
  props: ["reverse"],
  components: {
    Notification,
    iFrame
  },
  mounted() {
    EventBus.$on("notify", this.$notification);
  },
  computed: {
    position() {
      return "left: 50%; top: 30px; transform:translateX(-50%)";
    }
  }
});
</script>

<style>
.ph-notification-wrapper {
  position: fixed;
  margin: 20px;
  bottom: 0;
  right: 0;
  width: 50%;
  max-width: 650px;
}

.notification-enter-active,
.notification-leave-active {
  transition: all 0.5s;
}

.notification-enter,
.notification-leave-to {
  opacity: 0;
  transform: translateX(60px);
}

.notification-move {
  transition: transform 0.2s;
}
</style>