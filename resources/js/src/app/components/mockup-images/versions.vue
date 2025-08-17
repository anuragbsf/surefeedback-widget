<template>
  <Dialog
    data-cy="versions-dialog"
    :fullscreen="true"
    :visible.sync="showDialog"
    @open="fetchList"
    class="versions-dialog"
  >
    <template slot="title"></template>

    <slot name="body">
      <Container v-loading="loading" class="ph-versions-dialog__body">
        <Row :gutter="0">
          <Col :sm="24" :md="6" ref="versionList" class="version-container">
            <template v-if="versionSet.length > 0">
              <h4 style="margin-bottom: 2em" v-if="versionSet">Versions</h4>

              <div class="ph-versions">
                <div
                  class="ph-version-item"
                  :class="{
                    'ph-current-version': version.currentVersion,
                    'ph-selected-version': selectedVersion == version
                  }"
                  v-for="(version, index) in versionSet"
                  :key="version.id"
                  @click="selectedVersion = version"
                >
                  <Tag
                    size="mini"
                    :type="selectedVersion.id == version.id ? 'primary' : 'info'"
                  >v{{ index + 1 }}</Tag>

                  <span class="ph-version-date">
                    {{ localDate(version) }}
                    <Tooltip
                      class="restore-button"
                      v-if="
                        !version.currentVersion && selectedVersion.id == version.id
                      "
                    >
                      <div slot="content">Restore</div>
                      <Button size="mini" icon="el-icon-refresh" circle @click="restore(version)"></Button>
                    </Tooltip>
                  </span>

                  <span class="ph-version-time">at {{ localTime(version) }}</span>
                </div>
              </div>
            </template>

            <template v-if="versionSet.length < 0 && !loading">No Versions Yet!</template>
          </Col>

          <Col :sm="24" :md="18" class="image-container">
            <div class="el-dialog__headerbtn" @click="showDialog = false">
              <i class="el-dialog__close el-icon el-icon-close"></i>
            </div>
            <template v-for="version in versionSet">
              <VersionImage
                v-if="selectedVersion.id == version.id"
                :version="version"
                :key="version.id"
              />
            </template>
          </Col>
        </Row>
      </Container>
    </slot>
  </Dialog>
</template>

<script>
import VersionImage from "@app/components/mockup-images/version-image.vue";
import Image from "@app/store/models/Image.js";
import Version from "@app/store/models/Version.js";

import { Row, Col, Dialog, Container, Button, Tooltip, Tag } from "element-ui";

var format = require("date-fns/format");

export default {
  props: {
    image: Object,

    dialog: {
      type: Boolean,
      default: false
    }
  },

  components: {
    Row,
    Col,
    Dialog,
    Container,
    Button,
    Tooltip,
    Tag,
    Container,
    VersionImage
  },

  data() {
    return {
      showDialog: this.dialog,
      loading: true,
      fetched: false,
      selectedVersion: true
    };
  },

  computed: {
    versionSet() {
      return Version.query()
        .where("parent", this.image.id)
        .orderBy("date", "asc")
        .get();
    },
    lastVersion() {
      return this.versionSet.last();
    }
  },

  watch: {
    // update local variable
    dialog: function(value) {
      this.showDialog = value;
    },
    // emit close if not showing
    showDialog: function(value) {
      if (!value) this.$emit("close");
    }
  },

  methods: {
    getImageVersions(userId) {
      return this.imageVersions(this.$attrs.id);
    },

    fetchList() {
      if (this.fetched) return;

      this.loading = true;

      Version.dispatch("$fetch", {
        where: this.image.id
      })
        .then(data => {
          this.selectedVersion = _.last(this.versionSet);
          this.loading = false;
          this.fetched = true;
          this.scrollBottom();
        })
        .catch(() => {
          this.loading = false;
        });
    },

    restore(version) {
      // do hook
      ph.hooks.doAction("ph.image.version.restore", version, this);

      this.showDialog = false;
      this.currentVersion = false;
      this.selectedVersion = version;
      Image.update({
        where: this.image.id,
        data: {
          options: version.options,
          version: true,
          _mediaURL: "",
          featured_media: version.featured_media,
          title: {
            raw: version.title.rendered,
            rendered: version.title.rendered
          },
          _embedded: version._embedded,
          _links: version._links
        }
      });
    },

    localTime(item) {
      return format(item.date_gmt, "h:mma");
    },

    localDate(item) {
      return format(new Date(item.date_gmt), "dddd, MMM Do");
    },

    scrollBottom() {
      var versionList = this.$refs.versionList.$el;
      versionList.scrollTop = versionList.scrollHeight;
    }
  },

  beforeMount() {
    ph.hooks.doAction("ph.versions.beforeMount", this);
  },

  mounted() {
    ph.hooks.doAction("ph.versions.mounted", this);
  }
};
</script>

<style lang="scss">
.el-dialog__wrapper.versions-dialog {
  .el-dialog.is-fullscreen {
    width: calc(100% - 60px);
    height: calc(100% - 60px);
    margin: 30px;
    box-sizing: border-box;
    display: flex;
    box-sizing: border-box;
    flex-direction: column;

    @media screen and (max-width: 991px) {
      margin: 0 !important;
      width: 100%;
      height: 100%;
    }

    .ph-versions-dialog__body {
      height: 100%;
    }
  }

  img {
    max-width: 100% !important;
    height: auto !important;
  }
  .el-dialog {
    &__header {
      display: none;
    }
    &__body {
      height: 100%;
      padding: 0 !important;
    }
  }

  .el-row {
    width: 100%;
  }

  .versions-label {
    color: #909399;
    font-size: 12px;
  }

  .image-container {
    padding: 75px;
    display: flex;
    justify-content: center;
    background-color: #32373c;
    overflow: auto;
  }

  .image-container,
  .version-container {
    height: 100%;
  }

  .version-container {
    max-height: 50vh;
    overflow: auto;
  }

  @media screen and (min-width: 992px) {
    .image-container,
    .version-container {
      max-height: calc(100vh);
    }
  }

  .version-container {
    background-color: #f3f3f3;
    padding: 40px;
  }

  .ph-versions {
    position: relative;
    overflow: hidden;

    &:before {
      content: " ";
      position: absolute;
      width: 3px;
      height: 100%;
      left: 61px;
      bottom: 61px;
      background: #dcdcdc;
    }
  }
  .ph-version-item {
    display: block;
    position: relative;
    padding-left: 90px;
    margin-bottom: 30px;
    cursor: pointer;

    &::before {
      content: " ";
      position: absolute;
      width: 15px;
      height: 15px;
      left: 52px;
      top: 0;
      border-radius: 100px;
      background: #f3f3f3;
      border: 3px solid #dcdcdc;
      transition: background-color 0.5s ease, border-color 0.5s ease;
    }

    &.ph-current-version:before {
      width: 7px;
      height: 7px;
      left: 56px;
      top: 0;
      background: #f3f3f3;
    }

    &.ph-selected-version:before {
      color: var(--ph-accent-color, #4353ff);
    }

    .el-tag {
      position: absolute;
      left: 0;
    }

    .ph-version-date {
      font-weight: bold;
    }

    .ph-version-time {
      display: block;
      font-size: 12px;
      opacity: 0.5;
    }

    .restore-button {
      position: absolute;
      right: 0;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.35s ease;
    }

    &:hover {
      .restore-button {
        opacity: 1;
        visibility: visible;
      }
    }
  }

  .el-dialog__headerbtn .el-dialog__close,
  .el-dialog__headerbtn:hover .el-dialog__close {
    color: #909399;
  }
}
</style>
