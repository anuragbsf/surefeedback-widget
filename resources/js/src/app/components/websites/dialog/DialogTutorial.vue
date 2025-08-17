<template>
  <DialogTemplate v-on="$listeners" class="ph-text-center" @close="maybeSuccess">
    <div
      class="ph-text-3xl ph-mb-6 ph-leading-tight ph-tracking-tight ph-text-center"
    >{{ __( 'Welcome!', 'project-huddle' ) }}</div>
    <p
      class="ph-mb-8 ph-text-center ph-text-lg ph-text-gray-700"
    >{{ __( 'To leave a comment, click the comment button then click anywhere on the page.', 'project-huddle' ) }}</p>

    <div class="ph-relative ph-my-12 ph-inline-block ph-max-w-full">
      <svg
        class="ph-z-50"
        style="width: 30px; position: absolute; bottom: 5px; right: 30px; transform: translateX(-10px);"
        version="1.1"
        :class="animationClass"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        x="0px"
        y="0px"
        viewBox="0 0 28 28"
        enable-background="new 0 0 28 28"
        xml:space="preserve"
      >
        <polygon fill="#FFFFFF" points="8.2,20.9 8.2,4.9 19.8,16.5 13,16.5 12.6,16.6 " />
        <polygon fill="#FFFFFF" points="17.3,21.6 13.7,23.1 9,12 12.7,10.5 " />
        <rect
          x="12.5"
          y="13.6"
          transform="matrix(0.9221 -0.3871 0.3871 0.9221 -5.7605 6.5909)"
          width="2"
          height="8"
        />
        <polygon points="9.2,7.3 9.2,18.5 12.2,15.6 12.6,15.5 17.4,15.5 " />
      </svg>
      <div class="ph-flex ph-justify-end ph-relative ph-overflow-hidden ph-util-overflow-left">
        <div class="ph-select-none ph-bg-gray-900 ph-text-gray-600 ph-rounded ph-flex">
          <div class="ph-flex ph-items-center ph-p-3 ph-pl-1">
            <CommentsIcon class="ph-mr-3" />
            <PagesIcon class="ph-mr-1" />
            <ActivityIcon class="ph-mr-1" />
            <EyeIcon class="ph-mr-3" />
            <ApproveButton class="ph-mr-3" />
            <CommentButton />
          </div>
        </div>
      </div>
    </div>

    <ph-button
      class="ph-bg-primary ph-mt-10 ph-block ph-mx-auto"
      @click.native="$emit('success')"
    >{{ __('Okay', 'project-huddle')}}</ph-button>
  </DialogTemplate>
</template>

<script>
import DialogTemplate from "@app/components/websites/dialog/DialogTemplate";
import ApproveButton from "@app/components/websites/toolbar/parts/ApproveButton";
import CommentButton from "@app/components/websites/toolbar/parts/CommentButton";
import CommentsIcon from "@app/components/websites/toolbar/parts/CommentsIcon";
import PagesIcon from "@app/components/websites/toolbar/parts/PagesIcon";
import ActivityIcon from "@app/components/websites/toolbar/parts/ActivityIcon";
import EyeIcon from "@app/components/websites/toolbar/parts/EyeIcon";
import Button from "@app/components/ui/shared/Button";

export default {
  data() {
    return {
      enabled: false,
      animationTimer: null,
      animationClass: ""
    };
  },
  components: {
    "ph-button": Button,
    DialogTemplate,
    ApproveButton,
    CommentButton,
    CommentsIcon,
    ActivityIcon,
    PagesIcon,
    EyeIcon
  },
  mounted() {
    this.animation();
  },

  methods: {
    maybeSuccess(arg) {
      if (arg === "x") {
        this.$emit("success");
      }
    },
    animation() {
      this.animationClass = "ph-tutorial-animation";
      _.delay(() => {
        this.enabled = true;
        _.delay(() => {
          this.animationClass = "";
          this.enabled = false;
          _.defer(() => {
            this.animation();
          });
        }, 1000);
      }, 700);
    }
  }
};
</script>