import { sync } from 'vuex-pathify'
export default {
  computed: {
    me: sync('entities/users/me')
  }
}
