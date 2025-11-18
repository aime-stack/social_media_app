export enum QUERY_KEYS {
  // AUTH KEYS
  CREATE_USER_ACCOUNT = "createUserAccount",

  // USER KEYS
  GET_CURRENT_USER = "getCurrentUser",
  GET_USERS = "getUsers",
  GET_USER_BY_ID = "getUserById",

  // POST KEYS
  GET_POSTS = "getPosts",
  GET_INFINITE_POSTS = "getInfinitePosts",
  GET_RECENT_POSTS = "getRecentPosts",
  GET_POST_BY_ID = "getPostById",
  GET_USER_POSTS = "getUserPosts",
  GET_LIKED_POSTS = "getLikedPosts",
  GET_POPULAR_POSTS = "getPopularPosts",
  GET_DISCOVER_POSTS = "getDiscoverPosts",
  GET_TRENDING_HASHTAGS = "getTrendingHashtags",
  GET_FILE_PREVIEW = "getFilePreview",

  //  SEARCH KEYS
  SEARCH_POSTS = "getSearchPosts",

  // COMMENT KEYS
  GET_POST_COMMENTS = "getPostComments",

  // ADS / BOOST KEYS
  GET_BOOSTED_POSTS = "getBoostedPosts",
  GET_USER_ADS = "getUserAds",
  GET_ACTIVE_ADS = "getActiveAds",
}
