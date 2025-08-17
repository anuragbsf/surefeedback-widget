<template>
  <div v-if="project">
    <Row type="flex" align="middle" justify="space-between">
      <router-link :to="{ name: project.model_type }">
        <Button
          icon="el-icon-arrow-left"
          @click.native.prevent
          type="text"
        >{{ __('All Projects', 'project-huddle') }}</Button>
      </router-link>
    </Row>

    <Row class="ph-project-header" type="flex" align="baseline" justify="space-between">
      <div class="ph-project-header__title">
        <div class="ph-project-header__title--link-container">
          <a
            :href="project.link"
            class="ph-project-header__title--text"
            v-html="project.title.rendered || 'Untitled'"
          ></a>
          <a :href="project.link" class="el-button el-button--default el-button--mini is-round">
            {{ __('View', 'project-huddle') }}
            <i class="el-icon-arrow-right el-icon-right"></i>
          </a>
        </div>

        <Tooltip
          v-if="project.isApproved"
          class="item"
          effect="dark"
          :content="approvalInfo"
          placement="right"
        >
          <div style="cursor:pointer">
            <Tag type="success">{{ __("Approved", "project-huddle") }}</Tag>
          </div>
        </Tooltip>
      </div>
      <div class="ph-project-header__status">
        <template v-if="project.model_type === 'mockup'">
          <ProgressStats
            :approved="project.items_status.approved"
            :total="project.items_status.total"
            placement="top-start"
            title="Approved Images"
            approvedText="Approved"
          ></ProgressStats>
          <ProgressStatus
            trigger="manual"
            :approved="project.items_status.approved"
            :total="project.items_status.total"
            placement="top-start"
            title="Approved Images"
            approvedText="Approved"
          ></ProgressStatus>
        </template>
        <template v-else>
          <ProgressStats
            :approved="project.resolve_status.resolved"
            :total="project.resolve_status.total"
            placement="top-start"
            :title="__('Conversations', 'project-huddle')"
            :approvedText="__('Resolved', 'project-huddle')"
          ></ProgressStats>
          <ProgressStatus
            trigger="manual"
            :approved="project.resolve_status.resolved"
            :total="project.resolve_status.total"
            placement="top-start"
            :title="__('Conversations', 'project-huddle')"
            :approvedText="__('Resolved', 'project-huddle')"
          ></ProgressStatus>
        </template>
      </div>
    </Row>
  </div>
</template>

<script>
import { Row, Button, Tooltip, Tag } from "element-ui";
import ProgressStatus from "@app/components/status/progress-status.vue";
import ProgressStats from "@app/components/status/progress-status-numbers.vue";
export default {
  components: {
    Row,
    Button,
    Tooltip,
    Tag,
    ProgressStatus,
    ProgressStats
  },
  props: {
    project: Object
  }
};
</script>