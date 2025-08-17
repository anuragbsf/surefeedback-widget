<template>
  <div>
    <Dropdown v-if="me.id" :placement="position" class="ph-z-50">
      <template #trigger>
        <Avatar :user="me" class="ph-w-8 ph-h-8 ph-cursor-pointer" />
      </template>
      <div
        class="ph-flex ph-text-gray-700 ph-items-center ph-whitespace-no-wrap ph-px-1 ph-select-none ph-text-base ph-font-bold"
      >
        {{ me.name }}
      </div>
      <div
        class="ph-flex ph-text-gray-600 ph-items-center ph-whitespace-no-wrap ph-px-1 ph-select-none ph-mb-3 ph-pb-3 ph-border-b ph-border-gray-200"
      >
        {{ me.email }}
      </div>
      <a
        :href="logoutLink"
        @click.prevent="logout"
        target="_parent"
        class="ph-flex ph-text-gray-700 ph-items-center ph-whitespace-no-wrap ph-px-1 ph-select-none"
      >
        <i class="icon ph-mr-2 ph-w-4 ph-text-gray-600">
          <!--prettyhtml-ignore-->
          <svg viewBox="0 0 512 512" fill="currentColor" width="10" height="10">
            <!--prettyhtml-ignore-->
            <path
              d="M366.863 323.883l22.627 22.627L480 256l-90.51-90.51-22.628 22.628L418.745 240H192v32h226.745z"
            />
            <!--prettyhtml-ignore-->
            <path
              d="M391.491 391.766C355.229 428.029 307.018 448 255.736 448c-51.287 0-99.506-19.971-135.772-56.235C83.697 355.501 64 307.285 64 256c0-51.281 19.697-99.495 55.965-135.761C156.232 83.973 204.45 64 255.736 64c51.279 0 99.491 19.973 135.755 56.238a196.044 196.044 0 0 1 7.333 7.762h40.731c-40.474-58.028-107.709-96-183.819-96C132.021 32 32 132.298 32 256c0 123.715 100.021 224 223.736 224 76.112 0 143.35-37.97 183.822-96h-40.73a194.792 194.792 0 0 1-7.337 7.766z"
            />
          </svg>
        </i>
        {{ __("Logout", "project-huddle") }}
      </a>
    </Dropdown>
    <Tooltip @click.native="login" class="ph-cursor-pointer" v-else>
      <template #reference>
        <feather
          style="display: block"
          type="log-in"
          size="18"
          stroke-width="2"
        />
      </template>
      {{ __("Login", "project-huddle") }}
    </Tooltip>
  </div>
</template>

<script>
import Avatar from "@app/components/ui/shared/UserAvatar";
import Dropdown from "@app/components/ui/shared/Dropdown";
import Tooltip from "@app/components/ui/shared/Tooltip";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.userMenu",
  components: {
    Avatar,
    Dropdown,
    Tooltip,
  },
  props: {
    position: String,
  },
  computed: {
    logoutLink() {
      return PH_Settings?.logout_link;
    },
  },
  methods: {
    logout() {
      this.$store.set("entities/mockups/loading", true);
      this.$http
        .post("/users/logout")
        .catch(this.$error)
        .then(([data]) => {
          this.$me = null;
          location.reload();
        });
    },
    login() {
      this.$store.commit("ui/SET_DIALOG", {
        name: "login",
      });
    },
  },
});
</script>

