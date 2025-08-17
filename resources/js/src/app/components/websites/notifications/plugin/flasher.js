import Events from "./events";

export default {
  name: "Notifications",

  props: {
    reverse: {
      type: Boolean,
      default: false
    }
  },

  data() {
    return {
      items: []
    };
  },
  methods: {
    generateId() {
      return Math.random()
        .toString(36)
        .substr(2);
    },

    addItem(event) {
      let item = {
        id: this.generateId(),
        duration: 4000,
        close: () => this.closeItem(item),
        pause: () => this.pauseItem(item),
        unpause: () => this.unPauseItem(item),
        ...event
      };

      if ((item.duration && item.duration > 0) || !item.duration) {
        item.timer = setTimeout(() => item.close(item), item.duration);
      }

      if (this.reverse) {
        this.items.unshift(item);
      } else {
        this.items.push(item);
      }
    },

    closeItem(item) {
      this.items.splice(this.items.indexOf(item), 1);
    },

    pauseItem(item) {
      clearTimeout(item.timer);
    },

    unPauseItem(item) {
      if ((item.duration && item.duration > 0) || !item.duration) {
        item.timer = setTimeout(() => item.close(item), item.duration);
      }
    }
  },

  mounted() {
    Events.$on("notification", this.addItem);
  },
  beforeDestroy() {
    Events.$off("notification", this.addItem);
  },

  render() {
    return this.$scopedSlots.default({
      items: this.items,
      close: this.closeItem,
      pause: this.pauseItem,
      unpause: this.unPauseItem
    });
  }
};
