import Thread from "@models/MockupThread";
import Image from "@models/Image";

export default {
  props: {
    comment: Object,
  },
  computed: {
    up() {
      return this?.comment?._embedded?.up?.[0];
    },
    item() {
      return this?.comment?._embedded?.item?.[0];
    },
    image() {
      return Image.find(this.item.id);
    },
    content() {
      return this.up?.content?.rendered;
    },
  },

  methods: {
    navigate() {
      Thread.dispatch("navigate", Thread.find(this?.up?.id));
    },
  },
};
