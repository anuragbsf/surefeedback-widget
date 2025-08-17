<template>
  <div class="ph-private-comment"  @click="check_is_private">
    <ph-tag v-if="is_private" type="success">
      <Tooltip placement="top-start">
      <template #reference>
        <span class="ph-detail-icon ph-w-7 ph-cursor-pointer">
          <i class="ph-icon ph-locked-icon">
            <!--prettyhtml-ignore-->
            <svg id="Layer_1" style="width: 22px; fill: #ff0000;" version="1.1" viewBox="0 0 64 64" xml:space="preserve" xmlns="http://www.w3.org/2000/svg"><g><g id="Icon-Lock" transform="translate(284.000000, 430.000000)"><path d="M-237.7-401.3h-3v-6.4c0-6.2-5.1-11.3-11.3-11.3c-6.2,0-11.3,5.1-11.3,11.3v6.4h-3v-6.4 c0-7.9,6.4-14.3,14.3-14.3s14.3,6.4,14.3,14.3V-401.3" id="Fill-66"/><path d="M-239.2-374.1h-25.6c-2.6,0-4.8-2.2-4.8-4.8v-19.2c0-2.6,2.2-4.8,4.8-4.8h25.6 c2.6,0,4.8,2.2,4.8,4.8v19.2C-234.4-376.2-236.6-374.1-239.2-374.1L-239.2-374.1z M-264.8-399.7c-0.9,0-1.6,0.7-1.6,1.6v19.2 c0,0.9,0.7,1.6,1.6,1.6h25.6c0.9,0,1.6-0.7,1.6-1.6v-19.2c0-0.9-0.7-1.6-1.6-1.6H-264.8L-264.8-399.7z" id="Fill-67"/><path d="M-248.8-393.3c0,1.8-1.4,3.2-3.2,3.2s-3.2-1.4-3.2-3.2s1.4-3.2,3.2-3.2S-248.8-395-248.8-393.3" id="Fill-68"/><polyline id="Fill-69" points="-251.2,-393.3 -252.8,-393.3 -254.4,-383.7 -249.6,-383.7 -251.2,-393.3"/></g></g></svg>
          </i>
        </span>
        </template>
        {{ __( 'Private Comment', 'project-huddle') }}
       </Tooltip>
    </ph-tag>
    <ph-tag v-else>
      <Tooltip placement="top-start">
      <template #reference>
      <span class="ph-detail-icon ph-w-7 ph-cursor-pointer">
        <i class="ph-icon ph-unlocked-icon">
          <!--prettyhtml-ignore-->
          <svg id="Layer_1" style="width: 22px;" version="1.1" viewBox="0 0 64 64" xml:space="preserve" xmlns="http://www.w3.org/2000/svg"><g><g transform="translate(334.000000, 430.000000)"><path class="st0" d="M-313.2-401.2h-3v-6.4c0-7.8,6.4-14.2,14.2-14.2c7.2,0,13.2,5.3,14.1,12.4l-2.9,0.4 c-0.7-5.6-5.5-9.8-11.2-9.8c-6.2,0-11.2,5-11.2,11.2V-401.2" id="Fill-70"/><path class="st0" d="M-289.3-374.2h-25.5c-2.6,0-4.8-2.1-4.8-4.8v-19.1c0-2.6,2.1-4.8,4.8-4.8h25.5 c2.6,0,4.8,2.1,4.8,4.8v19.1C-284.5-376.3-286.6-374.2-289.3-374.2L-289.3-374.2z M-314.7-399.6c-0.9,0-1.6,0.7-1.6,1.6v19.1 c0,0.9,0.7,1.6,1.6,1.6h25.5c0.9,0,1.6-0.7,1.6-1.6v-19.1c0-0.9-0.7-1.6-1.6-1.6H-314.7L-314.7-399.6z" id="Fill-71"/><path class="st0" d="M-298.8-393.3c0,1.8-1.4,3.2-3.2,3.2s-3.2-1.4-3.2-3.2c0-1.8,1.4-3.2,3.2-3.2 S-298.8-395-298.8-393.3" id="Fill-72"/><polyline class="st0" id="Fill-73" points="-301.2,-393.3 -302.8,-393.3 -304.4,-383.7 -299.6,-383.7 -301.2,-393.3"/></g></g></svg>
        </i>
      </span>
      </template>
      {{ __( 'Public Comment', 'project-huddle') }}
      </Tooltip>
    </ph-tag>
  </div>
</template>

<script>
import Tooltip from "@app/components/ui/shared/Tooltip";
import { Tag } from "element-ui";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "thread.privateComment",

  components: {
    Tooltip,
    "ph-tag": Tag
  },

  data() {
    return {
      is_private: false
    };
  },

 props: {
    thread: Object,
    default() {
      return {
        is_private: false
      };
    }
  },

  mounted() {
    this.is_private = this.thread.is_private || false;
  },

  watch: {
    "thread.is_private": function(val) {
      this.is_private = val;
    }
  },

  methods: {
    check_is_private( val ) {
      this.is_private = !this.is_private;
      this.$emit( "change", this.is_private );
      this.save( this.is_private );
    },

    save(val) {
      // prevent loop
      if (this.fetching) {
        return;
      }

      let is_private = val;

      this.fetching = true;

      // cache old and update.
      let old = this.thread.is_private;
      this.thread.$update({ is_private: val });

      try {
        this.$store.dispatch("entities/website-threads/patch", {
          thread: this.thread,
          data: {
            is_private: val
          }
        });
      } catch (err) {
        err === "register" &&
          ph.store.commit("ui/SET_DIALOG", {
            name: "register",
            success: () => {
              console.log("is_private", val);
              return this.save( is_private );
            }
          });
        this.thread.$update({ is_private: old });
      } finally {
        this.$nextTick(() => {
          this.fetching = false;
        });
      }
    }
  }

});
</script>
