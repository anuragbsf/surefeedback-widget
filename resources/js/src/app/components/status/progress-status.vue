<template>
  <Popover
    :trigger="trigger"
    :placement="placement"
    popper-class="ph-approval-status-popper"
    width="250"
  >
    <slot name="content">
      <div class="ph-popup-stats">
        <div class="ph-popup-stats__title">{{ title }}</div>
        <Row :gutter="20">
          <Col
            :span="8"
            class="ph-popup-stats__stat"
            :class="{ 'ph-approved-text': isApproved, 'ph-progress-text': inProgress }"
          >
            <div class="ph-popup-stats__stat--number">{{ approved }}</div>
            <div class="ph-popup-stats__stat--label">{{ approvedText }}</div>
          </Col>

          <Col :span="8" class="ph-popup-stats__stat">
            <div class="ph-popup-stats__stat--number">{{ total }}</div>
            <div class="ph-popup-stats__stat--label">{{__('Total', 'project-huddle')}}</div>
          </Col>

          <Col :span="8" class="ph-popup-stats__stat">
            <div class="ph-popup-stats__stat--number">
              {{ Math.round(percentage) }}
              <span class="ph-popup-stats__stat--percent">%</span>
            </div>
            <div class="ph-popup-stats__stat--label">{{__('Complete', 'project-huddle')}}</div>
          </Col>
        </Row>
      </div>
    </slot>

    <div slot="reference" class="ph-popup-progress-reference">
      <slot name="reference">
        <Progress
          :type="type"
          :stroke-width="strokeWidth"
          :width="width"
          class="ph-popup-stats__progress-bar"
          :show-text="false"
          :status="barStatus"
          :percentage="percentage"
        ></Progress>
      </slot>
    </div>
  </Popover>
</template>

<script>
import Vue from "vue";
import time from "@app/utility/time.js";
import { __, sprintf } from "@wordpress/i18n";

import { Row, Col, Progress, Popover } from "element-ui";

export default Vue.extend({
  props: {
    approved: {
      type: Number,
      default: 0
    },
    type: {
      type: String,
      default: "line"
    },
    trigger: {
      type: String,
      default: "hover"
    },
    placement: {
      type: String,
      default: "bottom"
    },
    strokeWidth: {
      type: Number,
      default: 6
    },
    width: {
      type: Number,
      default: 48
    },
    total: {
      type: Number,
      default: 0
    },
    title: {
      type: String,
      default: "Progress"
    },
    approvedText: {
      type: String,
      default: "Approved"
    }
  },

  components: {
    Row,
    Col,
    Progress,
    Popover
  },

  computed: {
    remaining() {
      return this.total - this.approved;
    },

    isApproved() {
      return this.total > 0 && this.approved == this.total ? true : false;
    },

    inProgress() {
      return this.approved > 0 && !this.isApproved ? true : false;
    },

    percentage() {
      return this.total ? (this.approved / this.total) * 100 : 0;
    },

    barStatus() {
      return this.isApproved > 0 ? "success" : null;
    }
  }
});
</script>

<style lang="scss">
@import "@app/ui/element-variables.scss";

.ph-popup-stats {
  color: #222;

  .ph-approved-text {
    color: $--color-success;
  }
  .ph-progress-text {
    color: var(--ph-accent-color);
  }

  &__title {
    text-align: center;
    margin-bottom: 15px;
    font-size: 12px;
    opacity: 0.5;
  }

  &__progress-bar {
    padding: 5px;
    margin: -5px;
  }

  &__stat {
    text-align: center;
    margin-bottom: 15px;

    &--number {
      font-size: 26px;
      line-height: 1em;
      margin-bottom: 5px;
      display: flex;
      justify-content: center;
    }

    &--label {
      font-size: 12px;
      line-height: 1em;
      opacity: 0.5;
    }

    &--percent {
      font-size: 50%;
      display: block;
      margin-left: 3px;
      opacity: 0.5;
    }
  }
}
</style>
