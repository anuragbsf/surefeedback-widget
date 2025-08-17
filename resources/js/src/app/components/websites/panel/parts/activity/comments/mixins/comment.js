import { get } from "vuex-pathify";

export default {
  props: {
    comment: Object,
  },
  computed: {
    currentPageID: get("entities/pages/current@id"),
    isOnPage() {
      return this?.comment?._embedded?.item?.[0]?.id === this.currentPageID;
    },
    up() {
      return this?.comment?._embedded?.up?.[0];
    },
    content() {
      return this.up?.content?.rendered;
    },
  },

  methods: {
    navigate() {
      if (this.isOnPage) {
        this.$store.commit("entities/website-threads/SET_SCROLL", this?.up?.id);
      } else {
        this.confirmNavigate(this?.up?.link);
      }
    },
    confirmNavigate() {
      this.$store.commit("ui/SET_DIALOG", {
        name: "dialog",
        title: this.__("Navigate away from this page?", "project-huddle"),
        message: `<p>${this.__(
          "This link leads to another page. Do you want to navigate to that page now?",
          "project-huddle"
        )}</p>`,
        success: () => {
          window.parent.location.href = this?.up?.link;
        },
      });
    },
  },
};
