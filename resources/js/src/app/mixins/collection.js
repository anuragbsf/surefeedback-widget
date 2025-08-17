export default {
  data: function () {
    return {
      posts: [],
      totalPages: 0,
      totalPosts: 0,
      currentPage: 1,
      loading: true
    }
  },

  computed: {
    // a computed getter
    hasMore: function () {
      return this.posts.length < this.totalPosts
    }
  }
}
