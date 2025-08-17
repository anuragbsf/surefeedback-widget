<template>
  <Members :members="members" :selected="selected" @selected="toggle" @remove="remove" @deSelectAll="deSelectAll" @selectAll="selectAll"></Members>
</template>
<script>
import Members from "@app/components/ui/shared/Members";
import User from "@models/User";
import _get from "lodash.get";

// component registration
let { registerComponent } = ph.components;

export default registerComponent({
  name: "thread.membersSelect",
  props: {
    thread: Object
  },

  components: {
    Members
  },

  computed: {
    members() {
      return User.all();
    },
    selected() {
      return User.query()
        .whereIdIn(this.thread.members)
        .get();
    }
  },
  methods: {
    isMember(id) {
      return this.thread.members.indexOf(id) === -1;
    },

    toggle(id) {
      this.isMember(id) ? this.add(id) : this.remove(id);
    },

    add(id) {
      let members = _.uniq(this.thread.members.concat(id));
      this.thread.$update({ members: _.uniq(this.thread.members.concat(id)) });
      this.save(members);
    },

    remove(id) {
      let members = _.without(this.thread.members, id);
      this.thread.$update({ members: members });
      this.save(members);
    },

    save(members) {
      this.$store.dispatch("entities/website-threads/patch", {
        thread: this.thread,
        data: {
          members: members.length === 0 ? "" : members
        },
        params: {
          _embed: true,
          _expand: {
            all: "all"
          }
        }
      });
    },

    selectAll(e, members) {
      
      let adding_members = [];

      Object.entries(members).forEach( ([key, val]) => {
        adding_members = _.uniq(adding_members.concat(val.id));
      });
      this.thread.$update({ members: adding_members });
      this.save( adding_members );
    },

    deSelectAll(e, members) {
      let removed_members = [];
      this.thread.$update({ members: removed_members });
      this.save(removed_members);
    }
  }
});
</script>