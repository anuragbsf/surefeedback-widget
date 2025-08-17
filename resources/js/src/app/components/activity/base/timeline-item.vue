<template>
  <div class="ph-timeline-event">
    <div class="ph-timeline-event__label">
      <slot name="label"></slot>
    </div>
    <div class="ph-timeline-event__content">
      <div class="ph-timeline-event__summary">
        <div class="ph-timeline-event__summary--heading">
          <div class="ph-timeline-event__summary--icon" v-if="$slots.icon">
            <slot name="icon"></slot>
          </div>

          <slot name="summary"></slot>

          <div class="ph-date">
            <slot name="date"></slot>
          </div>

          <div class="ph-timeline-event__summary--right" v-if="$slots['heading-right']">
            <slot name="heading-right"></slot>
          </div>
        </div>

        <div class="ph-timeline-event__summary--meta">
          <slot name="summary-meta"></slot>
        </div>
      </div>
      <div class="ph-timeline-event__text">
        <slot name="content"></slot>
      </div>
      <div class="ph-timeline-event__meta">
        <div class="ph-timeline-event__meta--left">
          <slot name="meta-left"></slot>
        </div>
        <div class="ph-timeline-event__meta--right">
          <slot name="meta-right"></slot>
        </div>
        <slot name="meta"></slot>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
@import "@sass/global/_mixins.scss";
.ph-timeline-event {
  display: flex;
  flex-direction: row;
  width: 100%;
  padding: 0 0 25px 0;
  margin: 0em;
  background: none;
  border-top: none;
  line-height: 1.4em;
  font-size: 13px;

  p {
    margin-top: 0;
    margin-bottom: 0;
    line-height: 1.4em;
    font-size: 13px;
  }

  &__label {
    display: block;
    flex: 0 0 auto;
    width: 40px;
    height: auto;
    align-self: stretch;
    text-align: left;

    img {
      border-radius: 9999px;
      display: inline-block;
      max-width: 100% !important;
      height: auto !important;
    }
  }

  &__content {
    margin: 0.15em 0em 0.35em 1.15em;
    display: block;
    flex: 1 1 auto;
    align-self: stretch;
    text-align: left;
    word-wrap: break-word;
    position: relative;
  }

  &__summary {
    margin: 0em;
    font-weight: bold;
    font-size: 13px;
    color: #51595f;
    margin-bottom: 5px;

    > * {
      display: inline-block;
    }

    &--heading {
      display: flex;
      align-items: flex-start;
      margin-bottom: 3px;
    }

    &--icon {
      margin-right: 8px;
    }

    &--right {
      margin-left: auto;
    }

    &--meta {
      font-size: 0.85em;
      margin: 0;
      background: none;
      border: none;
      border-radius: 0;
      box-shadow: none;
      padding: 0em;
      color: rgba(0, 0, 0, 0.4);
      display: block;
      font-weight: normal;

      a {
        color: rgba(0, 0, 0, 0.6);
        text-decoration: none;
      }
    }
  }

  &__text {
    @include editor-styles;
    margin: 1em 0em 1.5em 0;
    background: none;
    padding: 0em;

    img,
    .ph-timeline-event__image {
      display: inline-block;
      margin: 0.5em 0.5em 0.5em 0;
      width: 8em;
      border-radius: 3px;
      overflow: hidden;
      background: #222;
    }
  }

  &__action {
    padding: 0 16px 0 0;
    cursor: pointer;
    color: rgba(0, 0, 0, 0.4);
    text-decoration: none;
  }

  .ph-user {
    display: inline-block;
    font-weight: bold;
    margin-right: 0em;
    vertical-align: baseline;
  }

  .ph-date {
    display: inline-block;
    float: none;
    font-weight: normal;
    font-size: 0.85714286em;
    font-style: normal;
    margin: 0em 0em 0em 0.5em;
    padding: 0em;
    color: rgba(0, 0, 0, 0.4);

    * {
      display: inline-block;
    }
  }

  &__meta {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    font-size: 0.85em;
    margin: 0.5em 0em 0em;
    background: none;
    border: none;
    border-radius: 0;
    box-shadow: none;
    padding: 0em;
    text-decoration: none;
    color: rgba(0, 0, 0, 0.6);

    &--left,
    &--right {
      display: flex;
      align-items: center;
      justify-content: flex-start;
    }
  }
}
</style>
