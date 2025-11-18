import {
  useQuery,
  useMutation,
  useQueryClient,
  useInfiniteQuery,
} from "@tanstack/react-query";

import { QUERY_KEYS } from "@/lib/react-query/queryKeys";
import {
  createUserAccount,
  signInAccount,
  getCurrentUser,
  signOutAccount,
  createComment,
  getPostComments,
  updateComment,
  deleteComment,
  createAd,
  boostPost,
  getBoostedPosts,
  getUserAds,
  getActiveAds,
  updateAdStatus,
  getUsers,
  createPost,
  getPostById,
  updatePost,
  getUserPosts,
  deletePost,
  likePost,
  getUserById,
  updateUser,
  getRecentPosts,
  getPopularPosts,
  getDiscoverPosts,
  getTrendingHashtags,
  getInfinitePosts,
  searchPosts,
  savePost,
  deleteSavedPost,
  getLikedPosts,
} from "@/lib/appwrite/api";
import {
  INewPost,
  INewUser,
  IUpdatePost,
  IUpdateUser,
  INewComment,
  IUpdateComment,
  INewAd,
  IBoostPost,
} from "@/types";

// ============================================================
// AUTH QUERIES
// ============================================================

export const useCreateUserAccount = () => {
  return useMutation({
    mutationFn: (user: INewUser) => createUserAccount(user),
  });
};

export const useSignInAccount = () => {
  return useMutation({
    mutationFn: (user: { email: string; password: string }) =>
      signInAccount(user),
  });
};

export const useSignOutAccount = () => {
  return useMutation({
    mutationFn: signOutAccount,
  });
};

// ============================================================
// POST QUERIES
// ============================================================

export const useGetPosts = () => {
  return useInfiniteQuery({
    queryKey: [QUERY_KEYS.GET_INFINITE_POSTS],
    queryFn: getInfinitePosts as any,
    getNextPageParam: (lastPage: any) => {
      // If there's no data, there are no more pages.
      if (lastPage && lastPage.documents.length === 0) {
        return null;
      }

      // Use the $id of the last document as the cursor.
      const lastId = lastPage.documents[lastPage.documents.length - 1].$id;
      return lastId;
    },
  });
};

export const useSearchPosts = (searchTerm: string) => {
  return useQuery({
    queryKey: [QUERY_KEYS.SEARCH_POSTS, searchTerm],
    queryFn: () => searchPosts(searchTerm),
    enabled: !!searchTerm,
  });
};

export const useGetRecentPosts = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.GET_RECENT_POSTS],
    queryFn: getRecentPosts,
  });
};

export const useGetPopularPosts = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.GET_POPULAR_POSTS],
    queryFn: getPopularPosts,
  });
};

export const useGetDiscoverPosts = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.GET_DISCOVER_POSTS],
    queryFn: getDiscoverPosts,
  });
};

export const useGetTrendingHashtags = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.GET_TRENDING_HASHTAGS],
    queryFn: getTrendingHashtags,
  });
};

export const useCreatePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (post: INewPost) => createPost(post),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_RECENT_POSTS],
      });
    },
  });
};

export const useGetPostById = (postId?: string) => {
  return useQuery({
    queryKey: [QUERY_KEYS.GET_POST_BY_ID, postId],
    queryFn: () => getPostById(postId),
    enabled: !!postId,
  });
};

export const useGetUserPosts = (userId?: string) => {
  return useQuery({
    queryKey: [QUERY_KEYS.GET_USER_POSTS, userId],
    queryFn: () => getUserPosts(userId),
    enabled: !!userId,
  });
};

export const useGetLikedPosts = (userId?: string) => {
  return useQuery({
    queryKey: [QUERY_KEYS.GET_LIKED_POSTS, userId],
    queryFn: () => getLikedPosts(userId),
    enabled: !!userId,
  });
};

export const useUpdatePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (post: IUpdatePost) => updatePost(post),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_POST_BY_ID, data?.$id],
      });
    },
  });
};

export const useDeletePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ postId, imageId }: { postId?: string; imageId: string }) =>
      deletePost(postId, imageId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_RECENT_POSTS],
      });
    },
  });
};

export const useLikePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      postId,
      likesArray,
    }: {
      postId: string;
      likesArray: string[];
    }) => likePost(postId, likesArray),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_POST_BY_ID, data?.$id],
      });
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_RECENT_POSTS],
      });
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_POSTS],
      });
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_CURRENT_USER],
      });
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_LIKED_POSTS],
      });
    },
  });
};

export const useSavePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ userId, postId }: { userId: string; postId: string }) =>
      savePost(userId, postId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_RECENT_POSTS],
      });
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_POSTS],
      });
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_CURRENT_USER],
      });
    },
  });
};

export const useDeleteSavedPost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (savedRecordId: string) => deleteSavedPost(savedRecordId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_RECENT_POSTS],
      });
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_POSTS],
      });
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_CURRENT_USER],
      });
    },
  });
};

// ============================================================
// USER QUERIES
// ============================================================

export const useGetCurrentUser = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.GET_CURRENT_USER],
    queryFn: getCurrentUser,
  });
};

export const useGetUsers = (limit?: number) => {
  return useQuery({
    queryKey: [QUERY_KEYS.GET_USERS],
    queryFn: () => getUsers(limit),
  });
};

export const useGetUserById = (userId: string) => {
  return useQuery({
    queryKey: [QUERY_KEYS.GET_USER_BY_ID, userId],
    queryFn: () => getUserById(userId),
    enabled: !!userId,
  });
};

export const useUpdateUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (user: IUpdateUser) => updateUser(user),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_CURRENT_USER],
      });
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_USER_BY_ID, data?.$id],
      });
    },
  });
};

// ============================================================
// COMMENT QUERIES
// ============================================================

export const useGetPostComments = (postId?: string) => {
  return useQuery({
    queryKey: [QUERY_KEYS.GET_POST_COMMENTS, postId],
    queryFn: () => getPostComments(postId as string),
    enabled: !!postId,
  });
};

export const useCreateComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (comment: INewComment) => createComment(comment),
    onSuccess: (data) => {
      if (data?.postId) {
        queryClient.invalidateQueries({
          queryKey: [QUERY_KEYS.GET_POST_COMMENTS, data.postId],
        });
        queryClient.invalidateQueries({
          queryKey: [QUERY_KEYS.GET_POST_BY_ID, data.postId],
        });
      }
    },
  });
};

export const useUpdateComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (comment: IUpdateComment) => updateComment(comment),
    onSuccess: (data) => {
      if (data?.postId) {
        queryClient.invalidateQueries({
          queryKey: [QUERY_KEYS.GET_POST_COMMENTS, data.postId],
        });
      }
    },
  });
};

export const useDeleteComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      commentId,
      postId,
    }: {
      commentId: string;
      postId: string;
    }) => deleteComment(commentId, postId),
    onSuccess: (_data, variables) => {
      if (variables?.postId) {
        queryClient.invalidateQueries({
          queryKey: [QUERY_KEYS.GET_POST_COMMENTS, variables.postId],
        });
        queryClient.invalidateQueries({
          queryKey: [QUERY_KEYS.GET_POST_BY_ID, variables.postId],
        });
      }
    },
  });
};

// ============================================================
// ADS / BOOST QUERIES
// ============================================================

export const useCreateAd = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (ad: INewAd) => createAd(ad),
    onSuccess: (data) => {
      if (data?.userId) {
        queryClient.invalidateQueries({
          queryKey: [QUERY_KEYS.GET_USER_ADS, data.userId],
        });
      }
    },
  });
};

export const useBoostPost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (boost: IBoostPost) => boostPost(boost),
    onSuccess: (data) => {
      if (data?.userId) {
        queryClient.invalidateQueries({
          queryKey: [QUERY_KEYS.GET_USER_ADS, data.userId],
        });
      }
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_BOOSTED_POSTS],
      });
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_ACTIVE_ADS],
      });
    },
  });
};

export const useGetBoostedPosts = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.GET_BOOSTED_POSTS],
    queryFn: getBoostedPosts,
  });
};

export const useGetUserAds = (userId?: string) => {
  return useQuery({
    queryKey: [QUERY_KEYS.GET_USER_ADS, userId],
    queryFn: () => getUserAds(userId as string),
    enabled: !!userId,
  });
};

export const useGetActiveAds = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.GET_ACTIVE_ADS],
    queryFn: getActiveAds,
  });
};

export const useUpdateAdStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      adId,
      status,
      userId,
    }: {
      adId: string;
      status: "active" | "paused" | "completed" | "pending";
      userId?: string;
    }) => updateAdStatus(adId, status),
    onSuccess: (_data, variables) => {
      if (variables?.userId) {
        queryClient.invalidateQueries({
          queryKey: [QUERY_KEYS.GET_USER_ADS, variables.userId],
        });
      }
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_ACTIVE_ADS],
      });
    },
  });
};
