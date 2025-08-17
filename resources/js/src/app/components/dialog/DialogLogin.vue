<template>
  <DialogTemplate v-on="$listeners">
    <div v-loading="loading">
      <div v-if="success" class="ph-text-center ph-text-green-600 ph-py-12">
        <strong
          class="ph-font-bold ph-text-xl ph-leading-none ph-block ph-mb-2"
          >{{ __("Thank you!", "project-huddle") }}</strong
        >
        <p class="ph-text-lg ph-text-green-500">
          {{ __("You have been successfully logged in.", "project-huddle") }}
        </p>
      </div>
      <template v-else>
        <div
          class="ph-text-3xl ph-mb-3 ph-leading-tight ph-text-gray-900 ph-tracking-tight"
        >
          {{ __("Please Login", "project-huddle") }}
        </div>

        <form class="ph-m-0" @submit.prevent="submit">
          <div class="ph-dialog-input ph-mb-6">
            <input
              type="text"
              class="ph-outline-none ph-placeholder-gray-800 ph-w-full ph-bg-gray-200 ph-border-none ph-block ph-p-5 ph-mb-3"
              v-model="username"
              :placeholder="__('Username or Email Address', 'project-huddle')"
            />
          
          <p class="login-password">
            <input
              type="password"
              class="ph-outline-none ph-placeholder-gray-800 ph-w-full ph-bg-gray-200 ph-border-none ph-block ph-p-5 ph-mb-3"
              v-model="password"
              :placeholder="__('Password', 'project-huddle')"
            />
          </p>
        </div>
          <div class="ph-dialog-buttons ph-flex ph-flex-wrap ph-items-center">
            <ph-button
              type="submit"
              name="wp-submit"
              id="wp-submit"
              class="ph-bg-primary"
              >{{ __("Log In", "project-huddle") }}</ph-button
            >
            <ph-button
              @click.native="register"
              :text="true"
              type="button"
            >{{ __('Back', 'project-huddle') }}</ph-button>
            <ph-button
              class="ph-ml-auto"
              :text="true"
              type="button"
              @click.native="resetDialog"
              >{{ __("Forgot your password?", "project-huddle") }}</ph-button
            >
          </div>
        </form>
      </template>
    </div>
  </DialogTemplate>
</template>

<script>
import DialogTemplate from "./DialogTemplate";
import Button from "@app/components/ui/shared/Button";
import { EventBus } from "@app/utility/event-bus";

import User from "@models/User";
import refreshNonce from "@app/store/ajax/refresh-nonce";

export default {
  data() {
    return {
      loading: false,
      success: false,
      username: "",
      password: "",
    };
  },

  components: {
    DialogTemplate,
    "ph-button": Button,
  },

  methods: {
    resetDialog() {
      this.$store.commit("ui/SET_DIALOG", {
        name: "resetpass",
      });
    },
    register() {
      this.$store.commit("ui/SET_DIALOG", {
        name: "register"
      });
    },
    async submit() {
      this.loading = true;
      await refreshNonce();
      this.$http
        .post("/users/login", {
          data: {
            username: this.username,
            password: this.password,
          },
        })
        .then(([data]) => {
          User.insertOrUpdate({ data });
          this.$store.set("entities/users/me", data);
          this.success = true;
          this.$emit("success");
          _.delay(() => {
            this.$emit("close");
          }, 2000);
          refreshNonce();
        })
        .finally(() => {
          this.loading = false;
        });
    },
  },
};
</script>