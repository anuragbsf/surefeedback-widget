<template>
  <DialogTemplate v-on="$listeners">
    <div v-loading="loading">
      <div v-if="success" class="ph-text-center ph-text-green-600 ph-py-12">
        <strong
          class="ph-font-bold ph-text-xl ph-leading-none ph-block ph-mb-2"
          >{{ __("Thank you!", "project-huddle") }}</strong
        >
      </div>

      <template v-else>
        <div
          class="ph-text-3xl ph-mb-6 ph-leading-tight ph-text-gray-900 ph-tracking-tight"
        >
          {{
            __(
              "Before you do that, please tell us about yourself!",
              "project-huddle"
            )
          }}
        </div>

        <form @submit.prevent="submit" class="ph-m-0">
          <div class="ph-dialog-input ph-mb-6">
            <input
              type="text"
              class="ph-outline-none ph-placeholder-gray-800 ph-w-full ph-bg-gray-200 ph-border-none ph-block ph-p-5 ph-mb-3"
              v-model="username"
              data-cy="username"
              id="ph-register-username"
              :placeholder="__('Your Name', 'project-huddle')"
              required
            />
            <input
              type="email"
              id="ph-register-email"
              class="ph-outline-none ph-placeholder-gray-800 ph-w-full ph-bg-gray-200 ph-border-none ph-block ph-p-5 ph-mb-3"
              v-model="email"
              data-cy="email"
              :placeholder="__('Email Address', 'project-huddle')"
              required
            />
          </div>

          <div class="ph-dialog-buttons-1 ph-flex ph-flex-wrap ph-items-center">
            <ph-button type="submit" class="ph-bg-primary">{{
              __("Done", "project-huddle")
            }}</ph-button>
            <ph-button :text="true" type="button" @click.native="$emit('close')">{{
              __("Cancel", "project-huddle")
            }}</ph-button>
            <ph-button
              @click.native="login"
              :text="true"
              type="button"
              class="ph-ml-auto"
              >{{ __("Login", "project-huddle") }}</ph-button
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
import { get } from "vuex-pathify";
import _get from "lodash.get";
import User from "@models/User";
import refreshNonce from "@app/store/ajax/refresh-nonce";

export default {
  data() {
    return {
      email: "",
      username: "",
      password: "",
      loading: false,
      success: false,
    };
  },

  components: {
    DialogTemplate,
    "ph-button": Button,
  },

  computed: {
    projectID: get("project/item@id"),
    showForm() {
      return !this.loading && !this.success;
    },
  },

  methods: {
    login() {
      this.$store.commit("ui/SET_DIALOG", {
        name: "login",
      });
    },
    async submit() {
      this.loading = true;
      await refreshNonce();
      this.$http
        .post("/users", {
          data: {
            email: this.email,
            username: this.username,
            project_id: ph.data.id,
            _signature:
              _get(parent, ["window", "PH_Website", "signature"]) || "",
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
        .catch((err) => {
            if('rest_forbidden' == err.responseJSON.code && 401 == err.responseJSON.data.status) {
              err.responseJSON.message = 'User registration is disabled. Try logging in instead.';
              err.responseText = JSON.stringify(err.responseJSON);
              this.$error(err);
            } else {
              this.$error(err);
            }
          })
        .finally(() => {
          this.loading = false;
        });
    },
  },
};
</script>
