<template>
  <transition name="ph-fade">
    <Dialog v-if="dialog" @close="dialog = false" :width="550">
      <div class="ph-space-y-10">
        <div
          class="ph-dialog-message ph-text-3xl ph-mb-6 ph-leading-tight ph-tracking-tight"
        >{{ __('Project Settings', 'project-huddle') }}</div>
        <fieldset class="ph-text-lg">
          <div class="ph-space-y-8">
            <Toggle v-model="form.allow_guests" data-cy="allow-guests">
              {{ __('Allow Guests', 'project-huddle') }}
              <template
                #description
              >{{ __('Allow anyone who visits this project to register and leave comments.', 'project-huddle') }}</template>
            </Toggle>
            <Toggle v-model="form.retina" data-cy="retina">
              {{ __('Retina Images', 'project-huddle') }}
              <template
                #description
              >{{__('Scale down images to half their size for retina screens', 'project-huddle')}}</template>
            </Toggle>
            <Toggle v-model="form.project_download" data-cy="download">
              {{ __('Image Download', 'project-huddle') }}
              <template
                #description
              >{{__('Adds a link that lets users download the image.', 'project-huddle')}}</template>
            </Toggle>
            <Toggle v-model="form.zoom" data-cy="zoom">
              {{ __('Zoom Control', 'project-huddle') }}
              <template
                #description
              >{{__('Let the user zoom in and out of the image using a trackpad or zoom controls.', 'project-huddle')}}</template>
            </Toggle>
            <Toggle v-model="form.project_approval" data-cy="approvals">
              {{ __('Approvals', 'project-huddle') }}
              <template
                #description
              >{{__('Enable approvals for this project.', 'project-huddle')}}</template>
            </Toggle>
            <Toggle v-model="form.project_unapproval" data-cy="unapprovals">
              {{ __('Unapprovals', 'project-huddle') }}
              <template
                #description
              >{{__('Enable unapproval of approved images for this project', 'project-huddle')}}</template>
            </Toggle>
            <Toggle v-model="form.request_change" data-cy="request-change">
              {{ __('Request Change', 'project-huddle') }}
              <template #description>
                {{ __('Enable Request Change for this project.', 'project-huddle') }}
              </template>
            </Toggle>
          </div>
        </fieldset>
        <div class="ph-flex ph-justify-end">
          <ph-button
            :text="true"
            type="button"
            @click.native="dialog = false"
          >{{ __('Cancel', 'project-huddle') }}</ph-button>
          <ph-button
            type="submit"
            class="ph-bg-primary"
            @click.native="save"
          >{{ __('Save', 'project-huddle') }}</ph-button>
        </div>
      </div>
    </Dialog>
  </transition>
</template>

<script>
import Dialog from "@app/components/dialog/DialogTemplate";
import Button from "@app/components/ui/shared/Button";
import Toggle from "./parts/SettingToggle";
import Mockup from "@models/Mockup";
import { sync } from "vuex-pathify";

export default {
  components: {
    Dialog,
    "ph-button": Button,
    Toggle
  },

  data() {
    return {
      form: {
        allow_guests: false,
        retina: false,
        project_download: false,
        zoom: false,
        project_approval: false,
        project_unapproval: false,
        request_change: true, // -- Added, default true
      }
    };
  },

  watch: {
    dialog(val) {
      if (val) {
        Object.keys(this.form).forEach(key => {
          // If the property exists on this.project, use it, else keep the default (true for request_change)
          if (typeof this.project[key] !== "undefined") {
            this.form[key] = this.project[key];
          }
        });
      }
    }
  },

  computed: {
    dialog: sync("ui/settingsDialog")
  },

  methods: {
    async save() {
      this.dialog = false;
      try {
        await this.project.$update(this.form);
        await Mockup.dispatch("patch", {
          post: this.project,
          data: this.form,
          params: {
            _embed: true
          }
        });
        this.$notification({
          text: this.__("Saved", "project-huddle"),
          type: "success",
          duration: 5000
        });
      } catch (e) {
        this.$error(e);
      }
    }
  }
};
</script>