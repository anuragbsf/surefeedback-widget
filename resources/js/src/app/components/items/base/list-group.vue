<template>
  <div class="ph-project-listing__group">
    <div class="ph-project-listing__title" @click="$emit('toggle')">
      <div class="ph-project-listing__title--left">
        <slot name="title-left"></slot>
      </div>
      <div class="ph-project-listing__title--right">
        <slot name="title-right"></slot>
      </div>
    </div>
    <transition name="el-fade-in">
      <div class="ph-project-listing__list" v-if="hasSlot('list')">
        <slot name="list"></slot>
      </div>
    </transition>

    <transition name="el-fade-in">
      <div class="ph-project-listing__footer" v-if="hasSlot('footer')">
        <slot name="footer"></slot>
      </div>
    </transition>
  </div>
</template>

<script>
export default {
  methods: {
    hasSlot(name = "default") {
      return !!this.$slots[name] || !!this.$scopedSlots[name];
    }
  }
};
</script>

<style lang="scss">
.ph-project-listing {
  margin-bottom: 50px;

  &__group {
    margin-bottom: 5px;
  }

  &__list {
    padding: 20px;
    margin: 10px 0;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
    border-radius: 4px;
    background: #fff;
  }

  &__title {
    cursor: pointer;
    text-transform: none;
    line-height: 1.4em;
    font-style: normal;
    font-size: 16px;
    color: #222;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    border-radius: 4px;
    white-space: nowrap;

    &--left,
    &--right {
      flex: 1;
      display: flex;
      align-items: center;

      > * {
        margin-right: 10px;
      }
    }

    &--right {
      justify-content: flex-end;
    }
  }
}
</style>
