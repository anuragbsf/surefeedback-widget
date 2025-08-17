<template>
  <div class="comment-textarea">
    <editor-menu-bubble
      :editor="editor"
      @hide="hideLinkMenu"
      :keep-in-bounds="keepInBounds"
      v-slot="{ commands, isActive, getMarkAttrs, menu }"
    >
      <div
        class="menububble"
        v-if="linkMenuIsActive"
        :class="{ 'is-active': menu.isActive }"
        :style="`left: ${menu.left}px; bottom: ${menu.top}px;`"
      >
        <form class="menububble__form" @submit.prevent="setLinkUrl(commands.link, linkUrl)">
          <input
            class="menububble__input"
            type="text"
            v-model="linkUrl"
            placeholder="https://"
            ref="linkInput"
            @keydown.esc="hideLinkMenu"
          />
          <button
            class="menububble__button"
            @click.prevent="setLinkUrl(commands.link, null)"
            type="button"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="feather feather-x"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </form>
      </div>
      <template v-else>
        <div
          class="menububble"
          :class="{ 'is-active': menu.isActive }"
          :style="`left: ${menu.left}px; bottom: ${menu.bottom}px;`"
        >
          <button
            class="menububble__button"
            :class="{ 'is-active': isActive.bold() }"
            @click.prevent="commands.bold"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M16.5,9.5A3.5,3.5,0,0,0,13,6H8.5a1,1,0,0,0-1,1V17a1,1,0,0,0,1,1H13a3.49,3.49,0,0,0,2.44-6A3.5,3.5,0,0,0,16.5,9.5ZM13,16H9.5V13H13a1.5,1.5,0,0,1,0,3Zm0-5H9.5V8H13a1.5,1.5,0,0,1,0,3Z"
              />
            </svg>
          </button>

          <button
            class="menububble__button"
            :class="{ 'is-active': isActive.italic() }"
            @click.prevent="commands.italic"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M17,6H11a1,1,0,0,0,0,2h1.52l-3.2,8H7a1,1,0,0,0,0,2h6a1,1,0,0,0,0-2H11.48l3.2-8H17a1,1,0,0,0,0-2Z"
              />
            </svg>
          </button>

          <button
            class="menububble__button"
            :class="{ 'is-active': isActive.blockquote() }"
            @click.prevent="commands.blockquote"
          >
            <svg viewBox="0 0 18 18" width="16" height="16">
              <rect class="ph-fill ph-stroke" height="3" width="3" x="4" y="5" />
              <rect class="ph-fill ph-stroke" height="3" width="3" x="11" y="5" />
              <path class="ph-even ph-fill ph-stroke" d="M7,8c0,4.031-3,5-3,5" />
              <path class="ph-even ph-fill ph-stroke" d="M14,8c0,4.031-3,5-3,5" />
            </svg>
          </button>

          <button
            class="menububble__button"
            :class="{ 'is-active': isActive.code_block() }"
            @click.prevent="commands.code_block"
          >
            <svg viewBox="0 0 18 18" width="16" height="16">
              <polyline class="ph-even ph-stroke" points="5 7 3 9 5 11" />
              <polyline class="ph-even ph-stroke" points="13 7 15 9 13 11" />
              <line class="ph-stroke" x1="10" x2="8" y1="5" y2="13" />
            </svg>
          </button>

          <button
            class="menububble__button"
            :class="{ 'is-active': isActive.link() }"
            @click.prevent="showLinkMenu(getMarkAttrs('link'))"
          >
            <svg viewBox="0 0 18 18" width="16" height="16">
              <line class="ph-stroke" x1="7" x2="11" y1="7" y2="11" />
              <path
                class="ph-even ph-stroke"
                d="M8.9,4.577a3.476,3.476,0,0,1,.36,4.679A3.476,3.476,0,0,1,4.577,8.9C3.185,7.5,2.035,6.4,4.217,4.217S7.5,3.185,8.9,4.577Z"
              />
              <path
                class="ph-even ph-stroke"
                d="M13.423,9.1a3.476,3.476,0,0,0-4.679-.36,3.476,3.476,0,0,0,.36,4.679c1.392,1.392,2.5,2.542,4.679.36S14.815,10.5,13.423,9.1Z"
              />
            </svg>
          </button>

          <button
            class="menububble__button"
            :class="{ 'is-active': isActive.ordered_list() }"
            @click.prevent="commands.ordered_list"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
              <path
                d="M7.75 4.5h15a1 1 0 0 0 0-2h-15a1 1 0 0 0 0 2zm15 6.5h-15a1 1 0 1 0 0 2h15a1 1 0 0 0 0-2zm0 8.5h-15a1 1 0 0 0 0 2h15a1 1 0 0 0 0-2zM2.212 17.248a2 2 0 0 0-1.933 1.484.75.75 0 1 0 1.45.386.5.5 0 1 1 .483.63.75.75 0 1 0 0 1.5.5.5 0 1 1-.482.635.75.75 0 1 0-1.445.4 2 2 0 1 0 3.589-1.648.251.251 0 0 1 0-.278 2 2 0 0 0-1.662-3.111zm2.038-6.5a2 2 0 0 0-4 0 .75.75 0 0 0 1.5 0 .5.5 0 0 1 1 0 1.031 1.031 0 0 1-.227.645L.414 14.029A.75.75 0 0 0 1 15.248h2.5a.75.75 0 0 0 0-1.5h-.419a.249.249 0 0 1-.195-.406L3.7 12.33a2.544 2.544 0 0 0 .55-1.582zM4 5.248h-.25A.25.25 0 0 1 3.5 5V1.623A1.377 1.377 0 0 0 2.125.248H1.5a.75.75 0 0 0 0 1.5h.25A.25.25 0 0 1 2 2v3a.25.25 0 0 1-.25.25H1.5a.75.75 0 0 0 0 1.5H4a.75.75 0 0 0 0-1.5z"
              />
            </svg>
          </button>

          <button
            class="menububble__button"
            :class="{ 'is-active': isActive.bullet_list() }"
            @click.prevent="commands.bullet_list"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
              <circle cx="2.5" cy="3.998" r="2.5" />
              <path d="M8.5 5H23a1 1 0 0 0 0-2H8.5a1 1 0 0 0 0 2z" />
              <circle cx="2.5" cy="11.998" r="2.5" />
              <path d="M23 11H8.5a1 1 0 0 0 0 2H23a1 1 0 0 0 0-2z" />
              <circle cx="2.5" cy="19.998" r="2.5" />
              <path d="M23 19H8.5a1 1 0 0 0 0 2H23a1 1 0 0 0 0-2z" />
            </svg>
          </button>
        </div>
      </template>
    </editor-menu-bubble>

    <editor-content class="editor__content" :editor="editor" />
    <div class="ph-editor__controls">
      <div class="ph-editor__controls--left">
        <slot name="footer-left"></slot>
      </div>
      <div class="ph-editor__controls--right">
        <slot name="footer-right"></slot>
      </div>
    </div>

    <div
      class="ph-suggestion-list"
      v-show="showSuggestions"
      ref="suggestions"
      :style="`left: ${suggestion.left}px;  bottom: ${suggestion.bottom}px;`"
    >
      <div
        class="ph-suggestion-list__items"
        v-if="hasResults"
        :style="{maxHeight: maxBubbleHeight}"
      >
        <div
          v-for="(user, index) in filteredUsers"
          :key="user.id"
          class="ph-suggestion-list__item"
          :class="{ 'is-selected': navigatedUserIndex === index }"
          @click.prevent="selectUser(user)"
        >
          <Avatar :user="user" />
          {{ user.name }}
        </div>
      </div>
      <div v-else class="ph-suggestion-list__item is-empty">No users found</div>
    </div>
  </div>
</template>

<script>
import Vue from "vue";
import Fuse from "fuse.js";
import { EventBus } from "@app/utility/event-bus.js";
import { get } from "vuex-pathify";
import { Editor, EditorContent, EditorMenuBubble } from "tiptap";
import Avatar from "@app/components/ui/avatar.vue";

import javascript from "highlight.js/lib/languages/javascript";
import css from "highlight.js/lib/languages/css";

import {
  Blockquote,
  BulletList,
  CodeBlock,
  CodeBlockHighlight,
  HardBreak,
  Mention,
  ListItem,
  OrderedList,
  Bold,
  Code,
  Italic,
  Link,
  Image,
  Strike,
  Underline,
  History,
  Placeholder
} from "tiptap-extensions";

export default Vue.extend({
  props: {
    placeholder: {
      type: String,
      default: ""
    },
    contentParent: String,
    value: String,
    projectMembers: {
      type: Array,
      default: () => {
        return [];
      }
    },
    default: String
  },

  components: {
    EditorContent,
    EditorMenuBubble,
    Avatar
  },

  data() {
    return {
      content: {
        raw: "",
        rendered: ""
      },
      focused: false,
      controls: false,
      keepInBounds: true,
      editor: null,
      linkUrl: null,
      linkMenuIsActive: false,
      query: null,
      suggestion: {
        left: 100,
        bottom: 54
      },
      maxBubbleHeight: "75px",
      suggestionRange: null,
      filteredUsers: [],
      navigatedUserIndex: 0,
      insertMention: () => {}
    };
  },

  mounted() {
    if (this.default && !this.content.rendered && !this.contentParent) {
      this.content.rendered = this.default;
    }

    if (this.contentParent) {
      this.content.rendered = this.contentParent;
    }

    this.createEditor();

    // programmatically mention
    EventBus.$on("mention", () => {
      const transaction = this.editor.state.tr.insertText(" @");
      this.editor.view.dispatch(transaction);
    });

    // this.$on("submit", comment => {
    //   // must be valid
    //   if (
    //     !this._backbone.model.isValid({
    //       event: "submitComment"
    //     }) ||
    //     (comment &&
    //       !comment.isValid({
    //         event: "submitComment"
    //       }))
    //   ) {
    //     return;
    //   }
    //   this.editor.clearContent(true);
    //   this.editor.blur();
    //   this.editor.focus();
    // });

    // this.$on("resetTextArea", () => {
    //   this.editor.clearContent(true);
    //   this.editor.blur();
    // });
  },

  beforeDestroy() {
    this.editor.destroy();
  },

  computed: {
    mentionsList() {
      if (this.projectMembers.length) {
        return this.projectMembers;
      }
      if (this.members.length) {
        return this.members;
      }
      return [];
    },
    members() {
      return this.$store.state[`members`]
        ? this.$store.get("members/items")
        : [];
    },
    hasResults() {
      return this.filteredUsers.length;
    },
    showSuggestions() {
      return this.query || this.hasResults;
    }
  },

  watch: {
    content(val) {
      this.$emit("update:contentParent", val);
    },

    contentParent(val) {
      if (!val) {
        this.editor.setContent(val, true);
      }
    },

    // focus editor when model focus attribute changes
    focused(val) {
      if (val) {
        this.editor.focus("end");
        this.focused = false;
      }
    }
  },

  methods: {
    createEditor() {
      if (!_.isNull(this.editor)) {
        return;
      }

      this.editor = new Editor({
        onUpdate: ({ state, getHTML, getJSON, transaction }) => {
          this.content = getHTML();
          this.$emit("input", this.content);

          // wait for dom
          this.$nextTick(() => {
            if (!this.$refs.suggestions.offsetParent) {
              return;
            }
            let { from, to } = state.selection;
            let start = this.editor.view.coordsAtPos(from),
              end = this.editor.view.coordsAtPos(to);
            let tooltip = this.$refs.suggestions.getBoundingClientRect();
            let box = this.$refs.suggestions.offsetParent.getBoundingClientRect();
            let left = Math.max((start.left + end.left) / 2, start.left + 3);

            // make sure we can't overflow left
            left =
              left - box.left < tooltip.width / 2
                ? tooltip.width / 2
                : left - box.left;

            this.suggestion.left = Math.min(
              box.width - tooltip.width / 2,
              left
            );
            this.suggestion.bottom = box.bottom - start.top;
          });
        },
        onFocus: ({ event, state, view }) => {
          this.controls = true;
        },
        onBlur: ({ event, state, view }) => {
          if (!this.content || this.content == "<p></p>") {
            this.controls = false;
          }
        },
        content: this.content.rendered,
        autoFocus: this.focused,
        extensions: [
          new Blockquote(),
          new BulletList(),
          new CodeBlockHighlight({
            languages: {
              javascript,
              css
            }
          }),
          new Image(),
          new CodeBlock(),
          new HardBreak(),
          new ListItem(),
          new OrderedList(),
          new Bold(),
          new Code(),
          new Italic(),
          new Link(),
          new Underline(),
          new History(),
          new Placeholder({
            emptyClass: "is-empty",
            emptyNodeText: this.placeholder,
            showOnlyWhenEditable: true
          }),
          new Mention({
            items: () => {
              return this.mentionsList;
            },
            // is called when a suggestion starts
            onEnter: ({ items, query, range, command, virtualNode }) => {
              this.query = query;
              this.filteredUsers = items;
              this.suggestionRange = range;
              // we save the command for inserting a selected mention
              // this allows us to call it inside of our custom popup
              // via keyboard navigation and on click
              this.insertMention = command;
            },
            // is called when a suggestion has changed
            onChange: ({ items, query, range, virtualNode }) => {
              this.query = query;
              this.filteredUsers = items;
              this.suggestionRange = range;
              this.navigatedUserIndex = 0;
            },
            // is called when a suggestion is cancelled
            onExit: () => {
              // reset all saved values
              this.query = null;
              this.filteredUsers = [];
              this.suggestionRange = null;
              this.navigatedUserIndex = 0;
            },
            // is called on every keyDown event while a suggestion is active
            onKeyDown: ({ event }) => {
              // pressing up arrow
              if (event.keyCode === 38) {
                this.upHandler();
                return true;
              }
              // pressing down arrow
              if (event.keyCode === 40) {
                this.downHandler();
                return true;
              }
              // pressing enter
              if (event.keyCode === 13) {
                this.enterHandler();
                return true;
              }
              return false;
            },
            // is called when a suggestion has changed
            onFilter: (items, query) => {
              if (!query) {
                return items;
              }
              const fuse = new Fuse(items, {
                threshold: 0.2,
                keys: ["name"]
              });
              return fuse.search(query);
            }
          })
        ]
      });
    },

    showLinkMenu(attrs) {
      this.linkUrl = attrs.href;
      this.linkMenuIsActive = true;
      this.$nextTick(() => {
        this.$refs.linkInput.focus();
      });
    },

    hideLinkMenu() {
      this.linkUrl = null;
      this.linkMenuIsActive = false;
    },

    setLinkUrl(command, url) {
      command({ href: url });
      this.hideLinkMenu();
      this.editor.focus();
    },

    blur() {
      this.editor.blur();
    },

    focus() {
      this.editor.focus();
    },

    clear() {
      this.editor.clearContent(true);
    },

    reset() {
      this.editor.clearContent(true);
      this.editor.destroy();
      this.createEditor();
    },

    // mentions
    // navigate to the previous item
    // if it's the first item, navigate to the last one
    upHandler() {
      this.navigatedUserIndex =
        (this.navigatedUserIndex + this.filteredUsers.length - 1) %
        this.filteredUsers.length;
    },

    // navigate to the next item
    // if it's the last item, navigate to the first one
    downHandler() {
      this.navigatedUserIndex =
        (this.navigatedUserIndex + 1) % this.filteredUsers.length;
    },

    enterHandler() {
      const user = this.filteredUsers[this.navigatedUserIndex];
      if (user) {
        this.selectUser(user);
      }
    },
    // we have to replace our suggestion text with a mention
    // so it's important to pass also the position of your suggestion text
    selectUser(user) {
      this.insertMention({
        range: this.suggestionRange,
        attrs: {
          id: user.id,
          label: user.name + ' ',
        }
      });
      this.editor.focus();
    }
  }
});
</script>

<style lang="scss">
@import "@sass/global/_editor.scss";
// .comment-textarea {
//   background: #f3f3f3;
//   font-size: 16px;
//   padding: 15px;
//   padding-bottom: 45px;
//   position: relative;
// }

.ph-editor__controls {
  box-sizing: border-box;
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 40px;
  padding: 10px;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  color: #c2c2c2;
}
</style>