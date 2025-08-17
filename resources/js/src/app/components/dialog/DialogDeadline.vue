<template>
  <DialogTemplate v-on="$listeners" width="320">
    <div class="ph-space-y-4">
      <div class="ph-text-xl ph-font-semibold">
        {{ __('Set Deadline', 'project-huddle') }}
      </div>
      <input
        type="datetime-local"
        v-model="localDeadline"
        class="ph-w-full ph-border ph-border-gray-300 ph-rounded ph-p-2 ph-text-gray-800"
      />
      <div class="ph-dialog-buttons ph-flex ph-justify-end ph-space-x-2">
        <ph-button :text="true" type="button" @click.native="$emit('close')">
          {{ __('Cancel', 'project-huddle') }}
        </ph-button>
        <ph-button type="button" class="ph-bg-primary" @click.native="save" :disabled="loading">
          <span v-if="loading">...</span>
          <span v-else>{{ __('Set Deadline', 'project-huddle') }}</span>
        </ph-button>
      </div>
    </div>
  </DialogTemplate>
</template>

<script>
import DialogTemplate from './DialogTemplate';
import Button from '@app/components/ui/shared/Button';
import http from '@app/store/ajax/ph-fetch-jwt';

export default {
  components: {
    DialogTemplate,
    'ph-button': Button
  },
  data() {
    return {
      localDeadline: '',
      loading: false
    };
  },
  computed: {
    model() {
      return this.$store.state.ui.dialog.model || {};
    }
  },
  mounted() {
    this.localDeadline = this.model?.deadline || '';
  },
  methods: {
    async save() {
      this.loading = true;
      try {
        await http.patch('/deadline/' + this.model.id, { data: { deadline: this.localDeadline } });
        this.$notification({
          text: this.__('Deadline saved', 'project-huddle'),
          type: 'success',
          duration: 3000
        });
        if (this.model.$update) {
          this.model.$update({ deadline: this.localDeadline });
        }
        this.$emit('success');
      } catch (e) {
        this.$notification({
          text: this.__('Error saving deadline', 'project-huddle'),
          type: 'error',
          duration: 3000
        });
      }
      this.loading = false;
      this.$emit('close');
    }
  }
};
</script>
