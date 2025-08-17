<template>
  <Layout @submit.native.prevent="submit" :error="error">
    <template #title>{{ __('Email Options', 'project-huddle') }}</template>

    <div class="ph-text-base ph-text-gray-800 ph-mb-4">
      {{ __('SureFeedback notifies people about their activity through email. Confirm the email options from here.', 'project-huddle') }}
    </div>

    <div class="ph-mb-8 ph-pb-8 ph-border-b ph-border-gray-200">
      <div class="ph-mb-6">
        <div
          class="ph-text-xl ph-font-bold ph-mb-1 ph-leading-normal"
        >{{ __('Sender', 'project-huddle') }}</div>
        <div
          class="ph-text-gray-600"
        >{{ __('Enter the settings specifically for SureFeedback emails.', 'project-huddle') }}</div>
      </div>

      <FormInput
        id="from_name"
        class="ph-mb-6"
        v-model="sender_name"
        data-cy="sender-name"
        type="text"
        :label="__('From Name', 'project-huddle')"
        :placeholder="__('Your Company Name', 'project-huddle')"
      />
      <FormInput
        id="from_email"
        class="ph-mb-6"
        data-cy="sender-email"
        v-model="sender_email"
        type="email"
        :label="__('Reply To', 'project-huddle')"
        :placeholder="__('support@yourcompany.com', 'project-huddle')"
      />
    </div>

    <div class="ph-mb-8 ph-pb-8 ph-border-b ph-border-gray-200">
      <div class="ph-mb-6">
        <div
          class="ph-text-xl ph-font-bold ph-mb-1 ph-leading-normal"
        >{{__('Frequency', 'project-huddle')}}</div>
        <div
          class="ph-text-gray-600"
        >{{ __('Choose to send immediate emails or a periodic activity digest email.', 'project-huddle') }}</div>
      </div>

      <div class="ph-mb-6">
        <Radio
          class="ph-mb-2"
          name="delivery"
          v-model="delivery"
          data-cy="delivery-off"
          label="off"
        >{{ __("Don't send any activity emails automatically.", "project-huddle")}}</Radio>

        <Radio
          class="ph-mb-2"
          name="delivery"
          v-model="delivery"
          data-cy="delivery-immediate"
          label="immediate"
        >{{ __("Send an email about each item right away.", "project-huddle")}}</Radio>

        <Radio
          class="ph-mb-2"
          name="delivery"
          v-model="delivery"
          data-cy="delivery-5"
          :label="5"
        >{{ __("Email a summary every 5 minutes at most.", "project-huddle")}}</Radio>

        <Radio
          class="ph-mb-2"
          name="delivery"
          v-model="delivery"
          data-cy="delivery-30"
          :label="30"
        >{{ __("Email a summary every 30 minutes at most.", "project-huddle")}}</Radio>

        <Radio
          class="ph-mb-2"
          name="delivery"
          v-model="delivery"
          data-cy="delivery-180"
          :label="180"
        >{{ __("Email a summary every 3 hours at most.", "project-huddle")}}</Radio>
      </div>
    </div>

    <div class="ph-mb-6">
      <div
        class="ph-text-xl ph-font-bold ph-mb-1 ph-leading-normal"
      >{{__('Reports', 'project-huddle')}}</div>
      <div
        class="ph-text-gray-600"
      >{{ __('Send daily and weekly email summaries to members of a project.', 'project-huddle') }}</div>
    </div>

    <div class="ph-flex ph-mb-4">
      <input data-cy="daily" type="checkbox" style="margin-top: 3px;" v-model="daily" />
      <label for="checkbox" class="ph-ml-2">
        <div class="ph-font-bold">{{ __('Daily Email Summary', 'project-huddle') }}</div>
        <div
          class="ph-text-gray-600"
        >{{__('Send a daily summary email to members of a project.', 'project-huddle')}}</div>
      </label>
    </div>
    <div class="ph-flex">
      <input data-cy="weekly" type="checkbox" style="margin-top: 3px;" v-model="weekly" />
      <label for="checkbox" class="ph-ml-2">
        <div class="ph-font-bold">{{ __('Weekly Email Summary', 'project-huddle') }}</div>
        <div
          class="ph-text-gray-600"
        >{{__('Send a weekly summary email to members of a project.', 'project-huddle')}}</div>
      </label>
    </div>

    <template #footer>
      <button
        type="submit"
        data-cy="next"
        :disabled="disabled"
        v-loading="loading"
        class="button button-primary button-large"
      >{{__('Next', 'project-huddle')}}</button>
    </template>

    <Modal :open.sync="modal" data-cy="jetpack-modal">
      <template v-if="!jetpack_loading">
        <div
          class="ph-mx-auto ph-flex ph-items-center ph-justify-center ph-h-12 ph-w-12 ph-rounded-full ph-bg-orange-100"
        >
          <!-- prettyhtml-ignore -->
          <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" class="ph-h-6 ph-w-6 ph-text-orange-600">
            <!-- prettyhtml-ignore -->
            <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <div class="ph-mt-3 ph-text-center sm:ph-mt-5">
          <h3
            class="ph-text-2xl ph-leading-normal ph-mb-4 ph-font-medium ph-text-gray-900"
          >{{__("Jetpack's Monitor Service Recommended", 'project-huddle') }}</h3>
          <div class="ph-mt-2">
            <p class="ph-text-gray-600">
              {{__("You've selected a scheduled email type. To ensure emails send on time, we recommend that you install Jetpack and enable downtime monitoring.", 'project-huddle')}}
            </p>
          </div>
        </div>

        <div
          class="ph-mt-5 sm:ph-mt-6 sm:ph-grid sm:ph-grid-cols-2 sm:ph-gap-3 sm:ph-grid-flow-row-dense"
        >
          <span class="ph-flex ph-w-full ph-rounded-md ph-shadow-sm">
            <button
              @click.prevent="next"
              class="button button-secondary button-hero ph-w-full"
            >{{__('No Thanks', 'project-huddle')}}</button>
          </span>
          <span class="ph-mt-3 ph-flex ph-w-full ph-rounded-md ph-shadow-sm sm:ph-mt-0">
            <button
              @click.prevent="installJetpack"
              data-cy="install"
              class="button button-primary button-hero ph-w-full"
            >{{ __("Install Now", 'project-huddle') }}</button>
          </span>
        </div>
      </template>
      <template v-else>
        <div
          v-loading="true"
          data-cy="jetpack-loading"
          class="ph-mx-auto ph-flex ph-items-center ph-justify-center ph-h-12 ph-w-12 ph-rounded-full ph-bg-green-100"
        ></div>
        <div class="ph-mt-3 ph-text-center sm:ph-mt-5">
          <h3
            class="ph-text-2xl ph-leading-normal ph-mb-4 ph-font-medium ph-text-gray-900"
          >{{ __('Downloading, installing and activating Jetpack', 'project-huddle') }}</h3>
          <div class="ph-mt-2">
            <p class="ph-text-gray-600">{{__('This may take several minutes.', 'project-huddle')}}</p>
          </div>
        </div>
      </template>
    </Modal>
  </Layout>
</template>

<script>
import Layout from "../layout/Content";
import Modal from "../layout/Modal";
import FormInput from "../components/Input";
import Radio from "../components/Radio";
import { sync } from "vuex-pathify";

export default {
  data() {
    return {
      modal: false,
      error: "",
      loading: false,
      jetpack_loading: false,
      from: {
        name: "",
        email: ""
      },
      disabled: false
    };
  },
  computed: {
    sender_name: sync("sender@name"),
    sender_email: sync("sender@email"),
    delivery: sync("delivery@throttle"),
    daily: sync("delivery@daily"),
    weekly: sync("delivery@weekly"),
    jetpack: sync("jetpack@enabled")
  },
  components: {
    FormInput,
    Modal,
    Radio,
    Layout
  },
  methods: {
    submit() {
      this.loading = true;

      jQuery.ajax({
        url: ajaxurl,
        method: "POST",
        data: {
          _ajax_nonce: phData.nonce,
          action: "ph_email_options",
          sender_name: this.sender_name,
          sender_email: this.sender_email,
          delivery: this.delivery,
          daily: this.daily,
          weekly: this.weekly
        },
        success: () => {
          if (this.delivery !== "off" && this.delivery !== "immediate") {
            if (this.jetpack) {
              this.next();
              return;
            }
            this.loading = false;
            this.modal = true;
            return;
          } else {
            this.next();
          }
        },
        error: resp => {
          this.error =
            _get(resp, "responseJSON.data[0].message") ||
            this.__(
              "An error has occurred. Please reach out to support@projecthuddle.com",
              "project-huddle"
            );
        },
        complete: () => {
          this.loading = false;
        }
      });
    },

    installJetpack() {
      this.jetpack_loading = true;
      this.modal = true;

      jQuery.ajax({
        url: ajaxurl,
        method: "POST",
        data: {
          _ajax_nonce: phData.nonce,
          action: "ph_enable_jetpack"
        },
        success: this.next,
        error: resp => {
          this.error =
            _get(resp, "responseJSON.data[0].message") ||
            this.__(
              "An error has occurred. Please reach out to support@projecthuddle.com",
              "project-huddle"
            );
        },
        complete: () => {
          this.loading = false;
          this.modal = false;
        }
      });
    },

    next() {
      this.$router.push("ready");
    }
  }
};
</script>
<style scoped>
.wp-picker-container input[type="text"].wp-color-picker {
  width: 6.5rem;
}
</style>