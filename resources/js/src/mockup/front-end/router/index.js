// add vue-router
import Vue from 'vue'
import VueRouter from 'vue-router'
Vue.use(VueRouter)

import ImageView from '@app/components/mockups/image/Image'
import Image from '@models/Image'
import Thread from '@models/MockupThread'
import store from '@mockup/store'

const routes = [
  {
    path: '/',
    beforeEnter: (to, from, next) => {
      store.set("ui/grid@open", true);
      let scroll = localStorage.getItem("ph-comment-scroll");
      if (scroll) {
        let thread = Thread.find(parseInt(scroll));
        if (thread) {
          let threadImage = Image.find(thread.parent_id);
          next({ name: "image", params: { slug: threadImage.slug } });
          return;
        }
      }
      next()
    }
  },
  {
    name: 'image',
    path: '/:slug?',
    component: ImageView,
    beforeEnter: (to, from, next) => {
      // find image if we have a slug
      if (!to.params.slug) {
        const image = Image.query().first()
        if (image && image.slug) {
          next({
            path: `/${image.slug}`
          })
        } else {
          next()
        }
      } else {
        next()
      }
    }
  }
]

const router = new VueRouter({
  routes // short for `routes: routes,
})
export default router
