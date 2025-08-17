<template>
  <Dialog :title="title" :visible.sync="showDialog" class="ph-display-options-dialog">
    <slot name="body" :options="form" />

    <Form label-position="top">
      <slot name="form" :options="form" />

      <FormItem data-cy="pdf-display-width" v-if="image.type == 'pdf'">
        <h3 class="ph-label">PDF Initial Display Width</h3>
        <p>Set the initial width of your pdf in pixels.</p>
        <Slider v-model="form.pdf_width" :step="10" :min="0" :max="5000" show-input></Slider>
        <div class="form-right">
          <Button type="text" class="muted" @click="form.pdf_width = 1180">Reset to Default</Button>
        </div>
      </FormItem>

      <Row type="flex" class="option-form-row" justify="space-between">
        <Col :md="12" :sm="24">
          <h3 class="ph-label">Alignment</h3>
          <p>Horizontal Alignment of Image.</p>
        </Col>
        <Col :md="12" :sm="24" class="form-right">
          <RadioGroup v-model="form.alignment" size="medium">
            <RadioButton label="left">Left</RadioButton>
            <RadioButton label="center">Center</RadioButton>
            <RadioButton label="right">Right</RadioButton>
          </RadioGroup>
        </Col>
      </Row>

      <Row type="flex" class="option-form-row" justify="space-between">
        <Col :md="10" :sm="24">
          <h3 class="ph-label">Size Behavior</h3>
          <p>Choose scaling/zoom of image.</p>
        </Col>
        <Col :md="14" :sm="24" class="form-right">
          <RadioGroup v-model="form.size" size="medium">
            <RadioButton border label="normal">Normal</RadioButton>
            <RadioButton border label="scale">Scale To Device Width</RadioButton>
          </RadioGroup>
        </Col>
      </Row>

      <Row type="flex" class="option-form-row" justify="space-between">
        <Col :md="10" :sm="24">
          <h3 class="ph-label">Background Color</h3>
          <p>Choose a background color for the image.</p>
        </Col>
        <Col :md="14" :sm="24" class="form-right">
          <ColorPicker v-model="form.background_color"></ColorPicker>
        </Col>
      </Row>

      <Row type="flex" class="option-form-row" justify="space-between">
        <Col :md="10" :sm="24">
          <h3 class="ph-label">Background Image</h3>
          <p>Enter a background image url.</p>
        </Col>
        <Col :md="14" :sm="24" class="form-right">
          <Input v-model="form.background_image">
            <template slot="prepend">http://</template>
          </Input>
        </Col>
      </Row>

      <Row type="flex" class="option-form-row" justify="space-between">
        <Col :md="10" :sm="24">
          <h3 class="ph-label">Background Image Position</h3>
          <p>Choose the background image position.</p>
        </Col>
        <Col :md="14" :sm="24" class="form-right">
          <Select v-model="form.background_image_position">
            <Option border value="center" label="Center"></Option>
            <Option border value="repeat" label="Tile"></Option>
            <Option border value="repeat-x" label="Horizontal Tile"></Option>
            <Option border value="cover" label="Cover"></Option>
          </Select>
        </Col>
      </Row>

      <Row
        slot="form-bottom"
        type="flex"
        class="option-form-row"
        justify="space-between"
        v-if="version && image.type == 'pdf'"
      >
        <Col :span="10">
          <h3 class="ph-label">Resolve Conversations</h3>
          <p>Resolve all the conversations on this pdf file.</p>
        </Col>
        <Col :span="14" class="form-right">
          <Tooltip
            :content="resolve ? 'Resolve All Conversations' : 'Don\'t resolve converations'"
            placement="top"
          >
            <el-switch v-model="resolve"></el-switch>
          </Tooltip>
        </Col>
      </Row>

      <slot name="form-bottom" :options="form"></slot>
    </Form>

    <span slot="footer" class="dialog-footer">
      <el-switch
        style="margin-right: auto; margin-left: 15px;"
        v-model="applyAll"
        :active-text="__('Apply to all images in project', 'project-huddle')"
      />
      <slot name="footer" :options="form">
        <Button @click="showDialog = false">Cancel</Button>
        <Button type="primary" @click="save" data-cy="set">{{ saveText }}</Button>
      </slot>
    </span>
  </Dialog>
</template>

<script>
import Image from "@app/store/models/Image.js";
import { __ } from "@wordpress/i18n";

import {
  Row,
  Col,
  Dialog,
  Form,
  FormItem,
  ColorPicker,
  Button,
  Slider,
  Select,
  Input,
  Option,
  RadioButton,
  RadioGroup,
  Switch
} from "element-ui";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "image.options",
  props: {
    title: {
      type: String,
      default: __("Display Options", "project-huddle")
    },
    open: {
      type: Boolean,
      default: false
    },
    saveText: {
      type: String,
      default: __("Set", "project-huddle")
    },
    image: {
      type: Object
    },
    version: {
      type: Boolean,
      default: false
    }
  },

  data() {
    return {
      programmatic: false,
      test: "test",
      applyAll: false,
      resolve: false,
      saveModel: false,
      form: PH.image_defaults
    };
  },

  components: {
    Row,
    Col,
    Dialog,
    Form,
    ColorPicker,
    Button,
    Select,
    Input,
    Option,
    FormItem,
    Slider,
    "el-switch": Switch,
    RadioButton,
    RadioGroup
  },

  beforeMount() {
    this.programmatic && document.body.appendChild(this.$el);
    ph.hooks.doAction("ph.displayOptions.beforeMount", this);
  },

  mounted() {
    if (this?.image?.options) {
      this.form = { ...this.image.options };
    }
  },

  watch: {
    open(val) {
      if (val) {
        if (this?.image?.options) {
          this.form = { ...this.image.options };
        }
      } else {
        this.applyAll = false;
      }
    }
  },

  computed: {
    showDialog: {
      get() {
        return this.open;
      },
      set(val) {
        this.$emit("update:open", val);
      }
    }
  },

  methods: {
    save() {
      this.showDialog = false;
      this.image.$update({ options: this.form });
      if (this.applyAll) {
        let images = Image.all();
        images.forEach(image => {
          image.$update({ options: this.form });
        });
      }
    },

    // destroy if programmatic
    close() {
      _.delay(() => {
        this.$destroy();
        if (typeof this.$el.remove !== "undefined") {
          this.$el.remove();
        } else if (typeof this.$el.parentNode !== "undefined") {
          this.$el.parentNode.removeChild(el);
        }
      }, 350);
    }
  }
});
</script>

<style lang="scss">
.dialog-footer {
  display: flex;
  justify-content: flex-end;
  align-items: center;
}
#adminmenuwrap,
#wpadminbar {
  z-index: 1990;
}
.option-form-row {
  flex-wrap: wrap;
}
@media screen and (max-width: 991px) {
  .el-dialog__wrapper .el-dialog {
    margin: 0 !important;
    width: auto;
  }
}

.ph-display-options-dialog {
  .el-dialog__header {
    padding: 34px;
    padding-bottom: 10px;
  }

  .ph-label {
    margin: 0;
    line-height: 1em;
  }
  .default-row {
    margin-bottom: 20px;
  }
  .muted {
    color: #999;
  }
  .option-form-row {
    margin-bottom: 30px;
    padding-bottom: 20px;
    border-bottom: 1px solid #f3f3f3;

    &:last-child {
      margin-bottom: 0;
      border: none;
      padding-bottom: 0;
    }
  }
  @media screen and (min-width: 991px) {
    .form-right {
      text-align: right;
    }
  }
  &.el-dialog__wrapper {
    .el-input input {
      margin: 0;
    }
    .el-dialog__body {
      padding: 30px 35px;
    }
    .el-dialog__title {
      font-size: 22px;
    }
  }

  .el-input {
    input.readonly,
    input[readonly],
    textarea.readonly,
    textarea[readonly] {
      background: white;
    }
  }
}
</style>
