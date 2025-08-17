<template>
  <TimelineItem v-if="!comment.is_private || is_accessible()" :time_gmt="comment.date_gmt">
    <template #icon> 
      <div v-if="comment.approval" class="ph-bg-white ph-py-1 ph--my-1 ph-text-primary">
       <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="feather feather-check-circle">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      </div>
       <div v-else
        class="ph-absolute ph-w-4 ph-h-4 ph-rounded-full ph-border-2 ph-bg-white ph-border-primary"
      ></div>
    </template>
   <template #content>
      <div v-if="comment.type=='ph_comment'">
        <strong>{{comment.author_name}}</strong>
        {{ __("left a comment.", "project-huddle") }}
        <PrivateIcon class="ph-inline-block ph-leading-4 ph--my-1" :comment="comment" />
      </div>
      
      <div v-if="comment.type=='ph_status'">
        <div class="ph-mt-2" v-html="comment.content.rendered"></div>
      </div> 
      <Controls class="ph-mt-2" :comment="comment" />
    </template>
  </TimelineItem>
</template>

<script>
import time from "@app/mixins/time";
import Tooltip from "@app/components/ui/shared/Tooltip";
import TimelineItem from "@app/components/ui/timeline/TimelineItem";
import Controls from "../Controls";
import comment from "../mixins/comment";
import PrivateIcon from "@app/components/ui/shared/PrivateIcon";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.activity.thread.commentActivity",
  mixins: [time, comment],
  components: {
    Tooltip,
    Controls,
    TimelineItem,
    PrivateIcon
  },
  props: {
    comment: Object
  },
  methods: {
    is_accessible() {
      var auth_user = localStorage.getItem("ph_authorization");
      var auth_user_role = localStorage.getItem("ph_user_role");
      var ph_accessible = parseInt( PH_Settings.ph_check_private_comment_access ); 
      
      if( ph_accessible ) {
        return true;
      } else if(auth_user == null || auth_user_role == null) {
        return false;
      }
      
      var accessible = PH_Settings.private_comment_access; 

      if (/\s/.test(auth_user_role)) {
        auth_user_role = auth_user_role
          .split(" ")
          .join("_")
          .toLowerCase();
        if (auth_user_role === "project_administrator") {
          auth_user_role = "project_admin";
        }
      } else {
        auth_user_role = auth_user_role.toLowerCase();
      }

      if (accessible.includes(auth_user_role)) {
        return true;
      }
      return false;
    },
  }
});
</script>