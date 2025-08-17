<template>
  <div
    class="ph-private-comment-icon"
    v-if="is_accessible() && comment.is_private"
  >
    <Tooltip
      data-cy="private-icon"
      class="ph-private-comment ph-text-gray-500 ph-mx-1"
    >
      <template #reference>
        <!--prettyhtml-ignore-->
        <svg
          id="Layer_1"
          style="width: 15px"
          version="1.1"
          viewBox="0 0 64 64"
          xml:space="preserve"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g>
            <g id="Icon-Lock" transform="translate(284.000000, 430.000000)">
              <path
                d="M-237.7-401.3h-3v-6.4c0-6.2-5.1-11.3-11.3-11.3c-6.2,0-11.3,5.1-11.3,11.3v6.4h-3v-6.4 c0-7.9,6.4-14.3,14.3-14.3s14.3,6.4,14.3,14.3V-401.3"
                id="Fill-66"
              />
              <path
                d="M-239.2-374.1h-25.6c-2.6,0-4.8-2.2-4.8-4.8v-19.2c0-2.6,2.2-4.8,4.8-4.8h25.6 c2.6,0,4.8,2.2,4.8,4.8v19.2C-234.4-376.2-236.6-374.1-239.2-374.1L-239.2-374.1z M-264.8-399.7c-0.9,0-1.6,0.7-1.6,1.6v19.2 c0,0.9,0.7,1.6,1.6,1.6h25.6c0.9,0,1.6-0.7,1.6-1.6v-19.2c0-0.9-0.7-1.6-1.6-1.6H-264.8L-264.8-399.7z"
                id="Fill-67"
              />
              <path
                d="M-248.8-393.3c0,1.8-1.4,3.2-3.2,3.2s-3.2-1.4-3.2-3.2s1.4-3.2,3.2-3.2S-248.8-395-248.8-393.3"
                id="Fill-68"
              />
              <polyline
                id="Fill-69"
                points="-251.2,-393.3 -252.8,-393.3 -254.4,-383.7 -249.6,-383.7 -251.2,-393.3"
              />
            </g>
          </g>
        </svg>
      </template>
      {{ __("Private Comment", "project-huddle") }}
    </Tooltip>
  </div>
</template>

<script>
import Tooltip from "@app/components/ui/shared/Tooltip";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "shared.privateIcon",

  props: {
    comment: Object,
  },

  components: {
    Tooltip,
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
  },
});
</script>
