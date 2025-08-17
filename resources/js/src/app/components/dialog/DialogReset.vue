<template>
  <DialogTemplate v-on="$listeners">
    <div v-loading="loading">
      <div v-if="success" class="ph-text-center ph-text-green-600 ph-py-12">
        <strong
          class="ph-font-bold ph-text-xl ph-leading-none ph-block ph-mb-2"
        >{{ __( 'Sent!', 'project-huddle') }}</strong>
        <p
          class="ph-text-lg ph-text-green-500"
        >{{ __('Please check your inbox to set your password.', 'project-huddle') }}</p>
      </div>
      <template v-else>
        <div
          class="ph-text-3xl ph-mb-6 ph-leading-tight ph-text-gray-900 ph-tracking-tight"
        >{{ __('Enter your username or email address.', 'project-huddle') }}</div>

        <p
          class="ph-text-gray-700 ph-mb-6"
        >{{ __('You will receive a link to create a new password via email.', 'project-huddle') }}</p>

        <form class="ph-m-0" @submit.prevent="reset">
          <div class="ph-dialog-input ph-mb-6">
            <input
              type="text"
              id="ph-register-username-email"
              class="ph-outline-none ph-placeholder-gray-800 ph-w-full ph-bg-gray-200 ph-border-none ph-block ph-p-5 ph-mb-3"
              :placeholder="__('Email or Username', 'project-huddle')"
              v-model="username"
              required
            />
          </div>

          <div class="ph-dialog-buttons-1 ph-flex ph-flex-wrap ph-items-center">
            <ph-button type="submit" class="ph-bg-primary">{{ __('Done', 'project-huddle') }}</ph-button>
            <ph-button :text="true" type="button">{{ __('Cancel', 'project-huddle') }}</ph-button>
            <ph-button
              @click.native="register"
              :text="true"
              type="button"
              class="ph-ml-auto"
            >{{ __('Register', 'project-huddle') }}</ph-button>
          </div>
        </form>
      </template>
    </div>
  </DialogTemplate>
</template>

<script>
import DialogTemplate from "@app/components/websites/dialog/DialogTemplate";
import Button from "@app/components/ui/shared/Button";
import { EventBus } from "@app/utility/event-bus";

export default {
  data() {
    return {
      username: "",
      loading: false,
      success: false
    };
  },
  components: {
    DialogTemplate,
    "ph-button": Button
  },
  methods: {
    register() {
      this.$store.commit("ui/SET_DIALOG", {
        name: "register"
      });
    },
    
    reset() {
      if (!this.username || this.loading) return;
      
      this.loading = true;
      
      this.$http
        .post("/users/reset", {
          data: {
            username: this.username.trim()
          }
        })
        .then(() => {
          this.success = true;
          this.$emit("success");
          
          setTimeout(() => {
            this.$emit("close");
          }, 1000);
        })
        .catch(error => {
          this.$error(error);
        })
        .finally(() => {
          this.loading = false;
        });
    }
  }
};
</script>