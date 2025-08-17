<template>
  <div class="ph-attachment" v-if="!error">
    <div
      class="ph-attachment__thumb"
      :loading="loading"
      :style="{backgroundImage: `url(${url})`}"
      :class="{'is-generic': !url}"
    >
      <Tooltip :content="__('Delete', 'project-huddle')" placement="top">
        <div class="ph-attachment__close-icon" @click.prevent="trash">
          <svg viewBox="0 0 512 512" fill="currentColor" width="9" height="9">
            <path
              d="M405 136.798L375.202 107 256 226.202 136.798 107 107 136.798 226.202 256 107 375.202 136.798 405 256 285.798 375.202 405 405 375.202 285.798 256z"
            />
          </svg>
        </div>
      </Tooltip>

      <a
        :href="media.source_url"
        class="ph-attachment__download-link"
        :download="media.title && media.title.rendered"
      >
        <svg viewBox="0 0 512 512" fill="currentColor" width="18" height="18">
          <path
            d="M403.002 217.001C388.998 148.002 328.998 96 256 96c-57.998 0-107.998 32.998-132.998 81.001C63.002 183.002 16 233.998 16 296c0 65.996 53.999 120 120 120h260c55 0 100-45 100-100 0-52.998-40.996-96.001-92.998-98.999zM224 268v-76h64v76h68L256 368 156 268h68z"
          />
        </svg>
      </a>

      <div class="ph-attachment__generic-icon" v-if="!url && extension">{{ extension }}</div>
    </div>
    <div
      class="ph-attachment__title"
      v-if="media.title && media.title.rendered"
      :data-text="media.title.rendered"
    >{{media.title.rendered}}</div>
  </div>
</template>

<script>
import request from "@app/mixins/request";
import _get from "lodash.get";
import { Tooltip } from "element-ui";
import mime from 'mime-to-extensions';
 
export default {
  mixins: [request],
  props: ["id"],
  components: {
    Tooltip
  },

  data() {
    return {
      error: false,
      loading: false,
      media: {}
    };
  },

  computed: {
    url() {
      return _get(this, "media.media_details.sizes.thumbnail.source_url");
    },
    extension() {
      return mime.extension(_get(this, "media.mime_type"));
    }
  },

  mounted() {
    this.fetch();
  },

  methods: {
    fetch() {
      this.loading = true;
      this.$get({
        url:
          wpApiSettings.root + wpApiSettings.versionString + "media/" + this.id
      })
        .then(data => {
          this.media = data;
        })
        .catch(() => {
          this.error = true;
        })
        .finally(() => {
          this.loading = false;
        });
    },

    trash() {
      this.$emit("trash", this.media);
    }
  }
};
</script>
<style lang="scss">
.ph-attachment {
  max-width: 50px;

  &__close-icon {
    position: absolute !important;
    top: -7px;
    right: -7px;
    background: #51595f;
    color: #fff;
    line-height: 0;
    border-radius: 99px;
    padding: 3px;
    cursor: pointer;
    z-index: 9;
  }

  &__thumb {
    width: 50px;
    height: 50px;
    margin-bottom: 10px;
    border-radius: 3px;
    border: 1px solid #a8acaf;
    background-color: #f3f3f3;
    box-shadow: 0 0 10px rgba(25, 29, 34, 0.1);
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center;
    position: relative;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-pack: center;
    justify-content: center;
    color: #fff;

    &.is-generic {
      color: #51595f;
    }
  }

  &__download-link {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    border-radius: 3px;
    bottom: 0;
    background: #191d22;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-pack: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.35s ease;
    color: #fff !important;
    cursor: pointer;

    &:hover {
      opacity: 0.75;
    }
  }

  &__title {
    font-size: 10px;
    line-height: 15px;
    min-height: 15px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    &:hover:after {
      content: attr(data-text);
      font-size: 12px;
      overflow: visible;
      text-overflow: inherit;
      background: #fff;
      position: absolute;
      left: auto;
      top: auto;
      width: auto;
      max-width: 20rem;
      border-radius: 3px;
      padding: 4px 8px;
      box-shadow: 0 2px 11px 0 rgba(25, 29, 34, 0.1);
      white-space: normal;
      word-wrap: break-word;
      display: block;
      color: black;
      margin-top: -1.2rem;
      margin-left: -6px;
    }
  }

  &__generic-icon {
    font-weight: bold;
    font-size: 12px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    padding: 0 5px;
  }
}
</style>