<template>
  <div>
    <transition name="ph-fade">
      <DialogRegister v-if="dialog.name === 'register'" @close="close" @success="success" />
      <DialogLogin v-else-if="dialog.name === 'login'" @close="close" @success="success" />
      <DialogReset v-else-if="dialog.name === 'resetpass'" @close="close" @success="success" />
      <DialogInfo
        v-else-if="dialog.name === 'details'"
        @close="close"
        :thread="dialog.model"
        @success="success"
      />
      <DialogConfirm
        v-else-if="dialog.name === 'dialog'"
        @success="success();close();"
        @close="close"
      />
      <DialogLightboxTemplate v-else-if="dialog.name === 'screenshot'" @close="close">
        <img :src="dialog.model.screenshot" style="max-width:100%; width: auto;" />
      </DialogLightboxTemplate>
      <DialogLightboxTemplate v-else-if="dialog.name === 'image'" @close="close">
        <img :src="dialog.model.url" style="max-width:100%; width: auto;" />
      </DialogLightboxTemplate>
      <DialogTutorial
        v-else-if="dialog.name === 'tutorial'"
        @success="success();close();"
        @close="close"
      />
      <DialogApproval
        :data="dialog.data"
        v-else-if="dialog.name === 'approval'"
        @success="success"
        @close="close"
      />
      <DialogShare
        v-else-if="dialog.name === 'share-project'"
        :data="dialog.data.link"
        @close="close"
        @success="success();close();"
      />
      <DialogDeadline
        v-else-if="dialog.name === 'deadline'"
        @close="close"
        @success="success"
      />
    </transition>
  </div>
</template>
<script>
import DialogRegister from "./DialogRegister";
import DialogLogin from "./DialogLogin";
import DialogReset from "./DialogReset";
import DialogInfo from "./DialogInfo";
import DialogTutorial from "./DialogTutorial";
import DialogApproval from "./DialogApproval";
import DialogConfirm from "./DialogConfirm";
import DialogShare from "./DialogShare";
import DialogLightboxTemplate from "./DialogLightboxTemplate";
import DialogDeadline from "./DialogDeadline";

// functions
import hotkeys from "hotkeys-js";

export default {
  data() {
    return {
      visible: false
    };
  },

  components: {
    DialogApproval,
    DialogConfirm,
    DialogRegister,
    DialogLogin,
    DialogReset,
    DialogTutorial,
    DialogLightboxTemplate,
    DialogShare,
    DialogInfo,
    DialogDeadline
  },

  mounted() {
    hotkeys("esc", (event, handler) => {
      this.close();
      return false;
    });
  },

  computed: {
    dialog() {
      return this.$store.state.ui.dialog;
    }
  },

  methods: {
    success(args) {
      if (typeof this.dialog.success === "function") {
        if (this.dialog.model) {
          this.dialog.success(this.dialog.model, args);
        } else {
          this.dialog.success(args);
        }
      }
    },

    close() {
      this.$store.commit("ui/RESET_DIALOG");
    }
  }
};
</script>