<template>
  <option>v{{number}} - {{ date }} at {{ time }}</option>
</template>

<script>
import { date, time } from "@app/utility/time";

export default {
  props: {
    number: Number,
    version: Object
  },
  computed: {
    date() {
      return date(this.version.date_gmt);
    },
    time() {
      return time(this.version.date_gmt);
    }
  }
};
</script>