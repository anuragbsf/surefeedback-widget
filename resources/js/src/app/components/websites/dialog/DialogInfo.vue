<template>
  <DialogTemplate v-on="$listeners">
    <div>
      <template v-if="thread">
        <div
          class="ph-text-3xl ph-mb-6 ph-leading-tight ph-text-gray-900 ph-tracking-tight"
        >{{__('Additional Information', 'project-huddle')}}</div>

        <p
          class="ph-p-6 ph-bg-orange-200 ph-text-orange-700 ph-mb-6 ph-rounded"
          v-if="thread.estimated"
        >
          <strong>{{__('This comment location is estimated.', 'project-huddle')}}</strong>
          <br />
          {{__('The original content has changed, so this comment location is based on an intelligent location guessing strategy and may be inaccurate.', 'project-huddle')}}
        </p>

        <p
          class="ph-p-6 ph-bg-orange-200 ph-text-orange-700 ph-mb-6 ph-rounded"
          v-if="thread.orphaned"
        >
          <strong>{{__('This comment location is orphaned.', 'project-huddle')}}</strong>
          <br />
          {{__('The original content has changed, so this comment location cannot be found.', 'project-huddle')}}
        </p>

        <div class="ph-mb-8 last:ph-mb-0">
          <h4 class="ph-font-bold ph-mb-2">{{__('HTML', 'project-huddle')}}</h4>
          <pre
            class="ph-rounded ph-bg-gray-200 ph-font-mono ph-text-gray-800 ph-text-sm ph-p-6 ph-whitespace-pre-line ph-overflow-auto ph-scrollbar-min-darker"
            style="max-height: 200px"
          >{{ thread.html }}</pre>
        </div>

        <div class="ph-mb-8 last:ph-mb-0" v-if="thread.path">
          <h4 class="ph-font-bold ph-mb-2">{{__('CSS Selector', 'project-huddle')}}</h4>
          <pre
            class="ph-rounded ph-bg-gray-200 ph-whitespace-pre ph-font-mono ph-text-gray-800 ph-text-sm ph-p-6 ph-overflow-auto ph-scrollbar-min-darker"
          >{{ thread.path }}</pre>
        </div>

        <div class="ph-mb-8 last:ph-mb-0" v-if="thread.xPath">
          <h4 class="ph-font-bold ph-mb-2">{{__('xPath', 'project-huddle')}}</h4>
          <pre
            class="ph-rounded ph-bg-gray-200 ph-whitespace-pre ph-font-mono ph-text-gray-800 ph-text-sm ph-p-6 ph-overflow-auto ph-scrollbar-min-darker"
          >{{ thread.xPath }}</pre>
        </div>

        <template v-if="thread.strategy">
          <div class="ph-mb-8 last:ph-mb-0">
            <h4 class="ph-font-bold ph-mb-2">{{__('Matching Strategy', 'project-huddle')}}</h4>
            <span
              class="ph-p-2 ph-leading-none ph-bg-primary-100 ph-text-primary ph-mb-2 ph-inline-block ph-text-xs ph-uppercase ph-font-bold ph-rounded"
            >{{thread.strategy.rendered}}</span>
            <p class="ph-text-gray-600">{{thread.strategy.description}}</p>
          </div>

          <template v-if="thread.strategy.result && thread.strategy.result.length">
            <h4 class="ph-font-bold ph-mb-2">Closest Matching Element</h4>
            <pre
              class="ph-rounded ph-bg-gray-200 ph-whitespace-pre-line ph-overflow-auto ph-scrollbar-min-darker ph-font-mono ph-text-gray-800 ph-text-sm ph-p-6 ph-mb-6"
              style="max-height: 200px"
            >{{ thread.strategy.result }}</pre>
          </template>
        </template>
      </template>
    </div>
  </DialogTemplate>
</template>

<script>
import DialogTemplate from "@app/components/websites/dialog/DialogTemplate";
import { EventBus } from "@app/utility/event-bus";
import { get } from "vuex-pathify";

export default {
  props: {
    thread: Object
  },
  components: {
    DialogTemplate
  }
};
</script>