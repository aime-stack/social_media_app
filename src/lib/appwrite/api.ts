import { ID, Query } from "appwrite";

import { appwriteConfig, account, databases, storage, avatars } from "./config";
import { IUpdatePost, INewPost, INewUser, IUpdateUser, INewComment, IUpdateComment, INewAd, IBoostPost } from "@/types";

// ============================================================
// AUTH
// ============================================================

// ============================== SIGN UP
export async function createUserAccount(user: INewUser) {
  try {
    // Step 1: Create the account
    const newAccount = await account.create(
      ID.unique(),
      user.email,
      user.password,
      user.name
    );

    if (!newAccount) {
      throw new Error("Failed to create account");
    }

    // Step 2: Create a session immediately (authenticate the user)
    // This is required because account.create() doesn't automatically log the user in
    // Without a session, the user is still a "guest" and can't create documents
    let session;
    try {
      session = await account.createEmailSession(user.email, user.password);
      if (!session) {
        throw new Error("Session creation returned null");
      }
    } catch (sessionError: any) {
      console.error("Failed to create session after account creation:", sessionError);
      // If session creation fails, we can't create the document (no permissions)
      // Throw an error so the user knows what happened
      const sessionErrorMessage = sessionError?.message || "Failed to create session. Please try logging in manually.";
      throw new Error(`Account created but session failed: ${sessionErrorMessage}`);
    }

    // Step 3: Generate avatar URL
    const avatarUrl = avatars.getInitials(user.name);

    // Step 4: Now create the user document (user should now be authenticated)
    const newUser = await saveUserToDB({
      accountId: newAccount.$id,
      name: newAccount.name,
      email: newAccount.email,
      username: user.username,
      imageUrl: avatarUrl.toString(), // Convert URL to string for Appwrite
    });

    if (!newUser) {
      throw new Error("Failed to save user to database");
    }

    return newUser;
  } catch (error: any) {
    console.error("createUserAccount error:", error);
    
    // Extract meaningful error message from Appwrite
    let errorMessage = "Failed to create account. Please try again.";
    
    if (error?.message) {
      const msg = error.message.toLowerCase();
      
      // User-friendly error messages
      if (msg.includes("email") && (msg.includes("invalid") || msg.includes("format"))) {
        errorMessage = "Please enter a valid email address.";
      } else if (msg.includes("password") && (msg.includes("weak") || msg.includes("length"))) {
        errorMessage = "Password must be at least 8 characters long.";
      } else if (msg.includes("already exists") || msg.includes("duplicate")) {
        errorMessage = "An account with this email already exists. Please sign in instead.";
      } else if (msg.includes("cors") || msg.includes("network")) {
        errorMessage = "Network error. Please check your connection and try again.";
      } else if (msg.includes("session")) {
        errorMessage = "Account created but login failed. Please try signing in manually.";
      } else {
        errorMessage = error.message;
      }
    } else if (error?.response?.message) {
      errorMessage = error.response.message;
    } else if (error?.type) {
      errorMessage = `Error: ${error.type}`;
    }
    
    throw new Error(errorMessage);
  }
}

// ============================== SAVE USER TO DB
export async function saveUserToDB(user: {
  accountId: string;
  email: string;
  name: string;
  imageUrl: string | URL; // Accept both string and URL
  username?: string;
}) {
  try {
    // Convert imageUrl to string if it's a URL object
    const userData = {
      accountId: user.accountId,
      email: user.email,
      name: user.name,
      imageUrl: typeof user.imageUrl === 'string' ? user.imageUrl : user.imageUrl.toString(),
      ...(user.username && { username: user.username }),
    };

    const newUser = await databases.createDocument(
      appwriteConfig.databaseId,
      appwriteConfig.userCollectionId,
      ID.unique(),
      userData
    );

    if (!newUser) {
      throw new Error("Failed to create user document");
    }

    return newUser;
  } catch (error: any) {
    console.error("saveUserToDB error:", error);
    
    let errorMessage = "Failed to save user profile. Please try again.";
    
    if (error?.message) {
      const msg = error.message.toLowerCase();
      
      // User-friendly error messages
      if (msg.includes("permission") || msg.includes("unauthorized")) {
        errorMessage = "Permission denied. Please try signing in again.";
      } else if (msg.includes("duplicate") || msg.includes("already exists")) {
        errorMessage = "Username already taken. Please choose a different username.";
      } else if (msg.includes("cors") || msg.includes("network")) {
        errorMessage = "Network error. Please check your connection and try again.";
      } else {
        errorMessage = error.message;
      }
    } else if (error?.response?.message) {
      errorMessage = error.response.message;
    } else if (error?.type) {
      errorMessage = `Error: ${error.type}`;
    }
    
    throw new Error(errorMessage);
  }
}

// ============================== SIGN IN
export async function signInAccount(user: { email: string; password: string }) {
  try {
    const session = await account.createEmailSession(user.email, user.password);
    
    if (!session) {
      throw new Error("Failed to create session");
    }

    return session;
  } catch (error: any) {
    console.error("signInAccount error:", error);
    
    let errorMessage = "Invalid email or password. Please try again.";
    
    if (error?.message) {
      const msg = error.message.toLowerCase();
      
      // User-friendly error messages
      if (msg.includes("invalid credentials") || msg.includes("wrong password") || msg.includes("invalid email")) {
        errorMessage = "Invalid email or password. Please check your credentials and try again.";
      } else if (msg.includes("user not found") || msg.includes("account not found")) {
        errorMessage = "No account found with this email. Please sign up first.";
      } else if (msg.includes("cors") || msg.includes("network")) {
        errorMessage = "Network error. Please check your connection and try again.";
      } else if (msg.includes("rate limit") || msg.includes("too many")) {
        errorMessage = "Too many login attempts. Please wait a moment and try again.";
      } else if (msg.includes("session")) {
        errorMessage = "Failed to create session. Please try again.";
      } else {
        errorMessage = error.message;
      }
    } else if (error?.response?.message) {
      errorMessage = error.response.message;
    } else if (error?.type) {
      errorMessage = `Error: ${error.type}`;
    }
    
    throw new Error(errorMessage);
  }
}

// ============================== GET ACCOUNT
export async function getAccount() {
  try {
    const currentAccount = await account.get();
    return currentAccount;
  } catch (error: any) {
    // Check if it's a "no session" error (expected when user is not logged in)
    const isUnauthorized = error?.code === 401 || 
                          error?.response?.code === 401 ||
                          error?.message?.includes("missing scopes") ||
                          error?.message?.includes("Unauthorized");
    
    if (isUnauthorized) {
      // This is expected when user is not logged in - don't log as error
      return null;
    }
    
    // For other errors, log them
    console.error("getAccount error:", error);
    return null;
  }
}

// ============================== GET USER
export async function getCurrentUser() {
  try {
    const currentAccount = await getAccount();

    if (!currentAccount) {
      // No active account - user is not logged in (expected, not an error)
      return null;
    }

    const currentUser = await databases.listDocuments(
      appwriteConfig.databaseId,
      appwriteConfig.userCollectionId,
      [Query.equal("accountId", currentAccount.$id)]
    );

    if (!currentUser || currentUser.documents.length === 0) {
      // User document not found - this might be an issue, but don't log as error
      // It could mean the user was deleted or document wasn't created
      return null;
    }

    return currentUser.documents[0];
  } catch (error: any) {
    // Check if it's a permission/unauthorized error (expected when not logged in)
    const isUnauthorized = error?.code === 401 || 
                          error?.response?.code === 401 ||
                          error?.message?.includes("not authorized") ||
                          error?.message?.includes("Unauthorized");
    
    if (!isUnauthorized) {
      // Only log non-unauthorized errors
      console.error("getCurrentUser error:", error);
    }
    
    // Return null instead of throwing for this function
    // as it's used in checkAuthUser which expects null on failure
    return null;
  }
}

// ============================== SIGN OUT
export async function signOutAccount() {
  try {
    const session = await account.deleteSession("current");

    return session;
  } catch (error) {
    console.log(error);
  }
}

// ============================================================
// POSTS
// ============================================================

// ============================== CREATE POST
export async function createPost(post: INewPost) {
  try {
    // Upload file to appwrite storage
    const uploadedFile = await uploadFile(post.file[0]);

    if (!uploadedFile) {
      throw new Error("Failed to upload file");
    }

    // Get file url
    const fileUrl = getFilePreview(uploadedFile.$id);
    if (!fileUrl) {
      await deleteFile(uploadedFile.$id);
      throw new Error("Failed to get file preview");
    }

    // Convert tags into array
    const tags = post.tags?.replace(/ /g, "").split(",") || [];

    // Ensure fileUrl is a string
    const imageUrlString = typeof fileUrl === 'string' ? fileUrl : String(fileUrl);

    // Create post
    // Note: creator should be a relationship reference (user document ID)
    const newPost = await databases.createDocument(
      appwriteConfig.databaseId,
      appwriteConfig.postCollectionId,
      ID.unique(),
      {
        creator: post.userId, // This should be the user document ID (relationship reference)
        caption: post.caption,
        imageUrl: imageUrlString,
        imageId: uploadedFile.$id,
        location: post.location || "",
        tags: tags,
        likes: [], // Initialize likes as empty array
      }
    );

    if (!newPost) {
      await deleteFile(uploadedFile.$id);
      throw new Error("Failed to create post document");
    }

    return newPost;
  } catch (error: any) {
    console.error("createPost error:", error);
    const errorMessage = error?.message || error?.response?.message || error?.type || "Failed to create post";
    throw new Error(errorMessage);
  }
}

// ============================== UPLOAD FILE
export async function uploadFile(file: File) {
  try {
    const uploadedFile = await storage.createFile(
      appwriteConfig.storageId,
      ID.unique(),
      file
    );

    return uploadedFile;
  } catch (error) {
    console.log(error);
  }
}

// ============================== GET FILE URL
export function getFilePreview(fileId: string) {
  try {
    const fileUrl = storage.getFilePreview(
      appwriteConfig.storageId,
      fileId,
      2000,
      2000,
      "top",
      100
    );

    if (!fileUrl) throw Error;

    // Convert URL object to string if needed
    return typeof fileUrl === 'string' ? fileUrl : fileUrl.toString();
  } catch (error) {
    console.log(error);
    return null;
  }
}

// ============================== DELETE FILE
export async function deleteFile(fileId: string) {
  if (!fileId) {
    console.warn("deleteFile: No fileId provided");
    return { status: "ok" };
  }

  try {
    await storage.deleteFile(appwriteConfig.storageId, fileId);
    return { status: "ok" };
  } catch (error: any) {
    // Check if it's a permission error
    const isUnauthorized = error?.code === 401 || 
                          error?.response?.code === 401 ||
                          error?.message?.includes("not authorized") ||
                          error?.message?.includes("Unauthorized");
    
    if (isUnauthorized) {
      console.error("deleteFile: Permission denied. Check storage bucket Delete permission for 'users' role.");
      // Don't throw - this allows the app to continue even if file deletion fails
      // The file will remain in storage but won't block other operations
      return { status: "error", message: "Permission denied" };
    }
    
    console.error("deleteFile error:", error);
    // For other errors, also don't throw to prevent blocking
    return { status: "error", message: error?.message || "Failed to delete file" };
  }
}

// ============================== GET POSTS
export async function searchPosts(searchTerm: string) {
  try {
    const posts = await databases.listDocuments(
      appwriteConfig.databaseId,
      appwriteConfig.postCollectionId,
      [Query.search("caption", searchTerm)]
    );

    if (!posts) throw Error;

    return posts;
  } catch (error) {
    console.log(error);
  }
}

export async function getInfinitePosts({ pageParam }: { pageParam: number }) {
  const queries: any[] = [Query.orderDesc("$updatedAt"), Query.limit(9)];

  if (pageParam) {
    queries.push(Query.cursorAfter(pageParam.toString()));
  }

  try {
    const posts = await databases.listDocuments(
      appwriteConfig.databaseId,
      appwriteConfig.postCollectionId,
      queries
    );

    if (!posts) throw Error;

    return posts;
  } catch (error) {
    console.log(error);
  }
}

// ============================== GET POST BY ID
export async function getPostById(postId?: string) {
  if (!postId) throw Error;

  try {
    const post = await databases.getDocument(
      appwriteConfig.databaseId,
      appwriteConfig.postCollectionId,
      postId
    );

    if (!post) throw Error;

    return post;
  } catch (error) {
    console.log(error);
  }
}

// ============================== UPDATE POST
export async function updatePost(post: IUpdatePost) {
  const hasFileToUpdate = post.file.length > 0;

  try {
    let image: { imageUrl: string; imageId: string } = {
      imageUrl: typeof post.imageUrl === 'string' ? post.imageUrl : post.imageUrl.toString(),
      imageId: post.imageId,
    };

    if (hasFileToUpdate) {
      // Upload new file to appwrite storage
      const uploadedFile = await uploadFile(post.file[0]);
      if (!uploadedFile) throw Error;

      // Get new file url
      const fileUrl = getFilePreview(uploadedFile.$id);
      if (!fileUrl) {
        await deleteFile(uploadedFile.$id);
        throw Error;
      }

      // Ensure fileUrl is a string
      const imageUrlString = typeof fileUrl === 'string' ? fileUrl : String(fileUrl);
      image = { imageUrl: imageUrlString, imageId: uploadedFile.$id };
    }

    // Convert tags into array
    const tags = post.tags?.replace(/ /g, "").split(",") || [];

    //  Update post
    const updatedPost = await databases.updateDocument(
      appwriteConfig.databaseId,
      appwriteConfig.postCollectionId,
      post.postId,
      {
        caption: post.caption,
        imageUrl: image.imageUrl,
        imageId: image.imageId,
        location: post.location,
        tags: tags,
      }
    );

    // Failed to update
    if (!updatedPost) {
      // Delete new file that has been recently uploaded
      if (hasFileToUpdate) {
        await deleteFile(image.imageId);
      }

      // If no new file uploaded, just throw error
      throw Error;
    }

    // Safely delete old file after successful update
    if (hasFileToUpdate) {
      await deleteFile(post.imageId);
    }

    return updatedPost;
  } catch (error) {
    console.log(error);
  }
}

// ============================== DELETE POST
export async function deletePost(postId?: string, imageId?: string) {
  if (!postId || !imageId) return;

  try {
    const statusCode = await databases.deleteDocument(
      appwriteConfig.databaseId,
      appwriteConfig.postCollectionId,
      postId
    );

    if (!statusCode) throw Error;

    await deleteFile(imageId);

    return { status: "Ok" };
  } catch (error) {
    console.log(error);
  }
}

// ============================== LIKE / UNLIKE POST
export async function likePost(postId: string, likesArray: string[]) {
  try {
    const updatedPost = await databases.updateDocument(
      appwriteConfig.databaseId,
      appwriteConfig.postCollectionId,
      postId,
      {
        likes: likesArray,
      }
    );

    if (!updatedPost) throw Error;

    return updatedPost;
  } catch (error) {
    console.log(error);
  }
}

// ============================== SAVE POST
export async function savePost(userId: string, postId: string) {
  try {
    const updatedPost = await databases.createDocument(
      appwriteConfig.databaseId,
      appwriteConfig.savesCollectionId,
      ID.unique(),
      {
        user: userId,
        post: postId,
      }
    );

    if (!updatedPost) throw Error;

    return updatedPost;
  } catch (error) {
    console.log(error);
  }
}
// ============================== DELETE SAVED POST
export async function deleteSavedPost(savedRecordId: string) {
  try {
    const statusCode = await databases.deleteDocument(
      appwriteConfig.databaseId,
      appwriteConfig.savesCollectionId,
      savedRecordId
    );

    if (!statusCode) throw Error;

    return { status: "Ok" };
  } catch (error) {
    console.log(error);
  }
}

// ============================== GET USER'S POST
export async function getUserPosts(userId?: string) {
  if (!userId) return;

  try {
    const post = await databases.listDocuments(
      appwriteConfig.databaseId,
      appwriteConfig.postCollectionId,
      [Query.equal("creator", userId), Query.orderDesc("$createdAt")]
    );

    if (!post) throw Error;

    return post;
  } catch (error) {
    console.log(error);
  }
}

// ============================== GET RECENT POSTS
export async function getRecentPosts() {
  try {
    const posts = await databases.listDocuments(
      appwriteConfig.databaseId,
      appwriteConfig.postCollectionId,
      [Query.orderDesc("$createdAt"), Query.limit(20)]
    );

    if (!posts) throw Error;

    return posts;
  } catch (error) {
    console.log(error);
  }
}

// ============================== GET POPULAR POSTS (BY HIGHEST LIKE COUNT)
export async function getPopularPosts() {
  try {
    const posts = await databases.listDocuments(
      appwriteConfig.databaseId,
      appwriteConfig.postCollectionId,
      [Query.orderDesc("$createdAt"), Query.limit(50)] // Get more posts to sort by likes
    );

    if (!posts) throw Error;

    // Sort posts by number of likes (descending)
    const sortedPosts = {
      ...posts,
      documents: posts.documents
        .map((post) => ({
          ...post,
          likesCount: Array.isArray(post.likes) ? post.likes.length : 0,
        }))
        .sort((a: any, b: any) => b.likesCount - a.likesCount)
        .slice(0, 20), // Return top 20
    };

    return sortedPosts;
  } catch (error) {
    console.log(error);
  }
}

// ============================== GET DISCOVER POSTS (ALL POSTS)
export async function getDiscoverPosts() {
  try {
    const posts = await databases.listDocuments(
      appwriteConfig.databaseId,
      appwriteConfig.postCollectionId,
      [Query.orderDesc("$createdAt"), Query.limit(20)]
    );

    if (!posts) throw Error;

    return posts;
  } catch (error) {
    console.log(error);
  }
}

// ============================== GET TRENDING HASHTAGS
export async function getTrendingHashtags() {
  try {
    const posts = await databases.listDocuments(
      appwriteConfig.databaseId,
      appwriteConfig.postCollectionId,
      [Query.orderDesc("$createdAt"), Query.limit(100)]
    );

    if (!posts) throw Error;

    // Extract hashtags from all posts
    const hashtagCount: { [key: string]: number } = {};
    
    posts.documents.forEach((post) => {
      if (post.tags && Array.isArray(post.tags)) {
        post.tags.forEach((tag: string) => {
          if (tag.trim()) {
            const hashtag = tag.trim().startsWith('#') ? tag.trim() : `#${tag.trim()}`;
            hashtagCount[hashtag] = (hashtagCount[hashtag] || 0) + 1;
          }
        });
      }
    });

    // Sort by count and return top 5
    const trending = Object.entries(hashtagCount)
      .map(([hashtag, count]) => ({ hashtag, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    return trending;
  } catch (error) {
    console.log(error);
    return [];
  }
}

// ============================== GET LIKED POSTS
export async function getLikedPosts(userId?: string) {
  if (!userId) return null;

  try {
    const posts = await databases.listDocuments(
      appwriteConfig.databaseId,
      appwriteConfig.postCollectionId,
      [Query.equal("likes", userId), Query.orderDesc("$createdAt")]
    );

    if (!posts) throw Error;

    return posts;
  } catch (error) {
    console.log(error);
    return null;
  }
}

// ============================================================
// USER
// ============================================================

// ============================== GET USERS
export async function getUsers(limit?: number) {
  const queries: any[] = [Query.orderDesc("$createdAt")];

  if (limit) {
    queries.push(Query.limit(limit));
  }

  try {
    const users = await databases.listDocuments(
      appwriteConfig.databaseId,
      appwriteConfig.userCollectionId,
      queries
    );

    if (!users) throw Error;

    return users;
  } catch (error) {
    console.log(error);
  }
}

// ============================== GET USER BY ID
export async function getUserById(userId: string) {
  try {
    const user = await databases.getDocument(
      appwriteConfig.databaseId,
      appwriteConfig.userCollectionId,
      userId
    );

    if (!user) throw Error;

    return user;
  } catch (error) {
    console.log(error);
  }
}

// ============================== UPDATE USER
export async function updateUser(user: IUpdateUser) {
  const hasFileToUpdate = user.file.length > 0;
  try {
    let image = {
      imageUrl: typeof user.imageUrl === 'string' ? user.imageUrl : user.imageUrl.toString(),
      imageId: user.imageId || "",
    };

    if (hasFileToUpdate) {
      // Upload new file to appwrite storage
      const uploadedFile = await uploadFile(user.file[0]);
      if (!uploadedFile) {
        throw new Error("Failed to upload file");
      }

      // Get new file url
      const fileUrl = getFilePreview(uploadedFile.$id);
      if (!fileUrl) {
        await deleteFile(uploadedFile.$id);
        throw new Error("Failed to get file preview URL");
      }

      image = { 
        imageUrl: typeof fileUrl === 'string' ? fileUrl : String(fileUrl), 
        imageId: uploadedFile.$id 
      };
    }

    //  Update user
    const updatedUser = await databases.updateDocument(
      appwriteConfig.databaseId,
      appwriteConfig.userCollectionId,
      user.userId,
      {
        name: user.name,
        bio: user.bio || "",
        imageUrl: image.imageUrl,
        imageId: image.imageId || "",
      }
    );

    // Failed to update
    if (!updatedUser) {
      // Delete new file that has been recently uploaded
      if (hasFileToUpdate && image.imageId) {
        await deleteFile(image.imageId);
      }
      throw new Error("Failed to update user document");
    }

    // Safely delete old file after successful update
    if (user.imageId && hasFileToUpdate && user.imageId !== image.imageId) {
      await deleteFile(user.imageId);
    }

    return updatedUser;
  } catch (error: any) {
    console.error("updateUser error:", error);
    const errorMessage = error?.message || error?.response?.message || error?.type || "Failed to update user";
    throw new Error(errorMessage);
  }
}

// ============================================================
// COMMENTS
// ============================================================

// ============================== CREATE COMMENT
export async function createComment(comment: INewComment) {
  try {
    if (!appwriteConfig.commentCollectionId) {
      throw new Error("Comment collection ID not configured. Please set VITE_APPWRITE_COMMENT_COLLECTION_ID in your .env file.");
    }

    const newComment = await databases.createDocument(
      appwriteConfig.databaseId,
      appwriteConfig.commentCollectionId,
      ID.unique(),
      {
        postId: comment.postId,
        userId: comment.userId,
        text: comment.text,
      }
    );

    if (!newComment) {
      throw new Error("Failed to create comment");
    }

    // Update post comment count (optional - can be calculated dynamically)
    try {
      const post = await databases.getDocument(
        appwriteConfig.databaseId,
        appwriteConfig.postCollectionId,
        comment.postId
      );
      
      // If post has commentCount attribute, increment it
      if (post.commentCount !== undefined) {
        await databases.updateDocument(
          appwriteConfig.databaseId,
          appwriteConfig.postCollectionId,
          comment.postId,
          {
            commentCount: (post.commentCount || 0) + 1,
          }
        );
      }
    } catch (error) {
      // Comment count update is optional, don't fail the whole operation
      console.warn("Failed to update comment count:", error);
    }

    return newComment;
  } catch (error: any) {
    console.error("createComment error:", error);
    const errorMessage = error?.message || error?.response?.message || error?.type || "Failed to create comment";
    throw new Error(errorMessage);
  }
}

// ============================== GET POST COMMENTS
export async function getPostComments(postId: string) {
  try {
    if (!appwriteConfig.commentCollectionId) {
      return { documents: [] };
    }

    const comments = await databases.listDocuments(
      appwriteConfig.databaseId,
      appwriteConfig.commentCollectionId,
      [
        Query.equal("postId", postId),
        Query.orderDesc("$createdAt"),
      ]
    );

    return comments;
  } catch (error: any) {
    console.error("getPostComments error:", error);
    return { documents: [] };
  }
}

// ============================== UPDATE COMMENT
export async function updateComment(comment: IUpdateComment) {
  try {
    if (!appwriteConfig.commentCollectionId) {
      throw new Error("Comment collection ID not configured");
    }

    const updatedComment = await databases.updateDocument(
      appwriteConfig.databaseId,
      appwriteConfig.commentCollectionId,
      comment.commentId,
      {
        text: comment.text,
      }
    );

    if (!updatedComment) {
      throw new Error("Failed to update comment");
    }

    return updatedComment;
  } catch (error: any) {
    console.error("updateComment error:", error);
    const errorMessage = error?.message || error?.response?.message || error?.type || "Failed to update comment";
    throw new Error(errorMessage);
  }
}

// ============================== DELETE COMMENT
export async function deleteComment(commentId: string, postId: string) {
  try {
    if (!appwriteConfig.commentCollectionId) {
      throw new Error("Comment collection ID not configured");
    }

    await databases.deleteDocument(
      appwriteConfig.databaseId,
      appwriteConfig.commentCollectionId,
      commentId
    );

    // Decrement post comment count (optional)
    try {
      const post = await databases.getDocument(
        appwriteConfig.databaseId,
        appwriteConfig.postCollectionId,
        postId
      );
      
      if (post.commentCount !== undefined && post.commentCount > 0) {
        await databases.updateDocument(
          appwriteConfig.databaseId,
          appwriteConfig.postCollectionId,
          postId,
          {
            commentCount: post.commentCount - 1,
          }
        );
      }
    } catch (error) {
      console.warn("Failed to update comment count:", error);
    }

    return { status: "ok" };
  } catch (error: any) {
    console.error("deleteComment error:", error);
    const errorMessage = error?.message || error?.response?.message || error?.type || "Failed to delete comment";
    throw new Error(errorMessage);
  }
}

// ============================================================
// ADS MANAGER
// ============================================================

// ============================== CREATE AD
export async function createAd(ad: INewAd) {
  try {
    if (!appwriteConfig.adsCollectionId) {
      throw new Error("Ads collection ID not configured. Please set VITE_APPWRITE_ADS_COLLECTION_ID in your .env file.");
    }

    const newAd = await databases.createDocument(
      appwriteConfig.databaseId,
      appwriteConfig.adsCollectionId,
      ID.unique(),
      {
        userId: ad.userId,
        postId: ad.postId || null,
        type: ad.type,
        status: "pending",
        budget: ad.budget,
        spent: 0,
        duration: ad.duration,
        startDate: ad.startDate,
        endDate: ad.endDate,
        targetAudience: ad.targetAudience || null,
        productName: ad.productName || null,
        productDescription: ad.productDescription || null,
        productPrice: ad.productPrice || null,
        productImageUrl: ad.productImageUrl || null,
        productLink: ad.productLink || null,
        impressions: 0,
        clicks: 0,
      }
    );

    if (!newAd) {
      throw new Error("Failed to create ad");
    }

    return newAd;
  } catch (error: any) {
    console.error("createAd error:", error);
    const errorMessage = error?.message || error?.response?.message || error?.type || "Failed to create ad";
    throw new Error(errorMessage);
  }
}

// ============================== BOOST POST
export async function boostPost(boost: IBoostPost) {
  try {
    if (!appwriteConfig.adsCollectionId) {
      throw new Error("Ads collection ID not configured");
    }

    const now = new Date();
    const endDate = new Date(now);
    endDate.setDate(endDate.getDate() + boost.duration);

    // Create ad for the boosted post
    const ad = await createAd({
      userId: boost.userId,
      postId: boost.postId,
      type: "post",
      budget: boost.budget,
      duration: boost.duration,
      startDate: now.toISOString(),
      endDate: endDate.toISOString(),
    });

    // Mark post as boosted
    try {
      await databases.updateDocument(
        appwriteConfig.databaseId,
        appwriteConfig.postCollectionId,
        boost.postId,
        {
          isBoosted: true,
          boostedUntil: endDate.toISOString(),
        }
      );
    } catch (error) {
      console.warn("Failed to update post boost status:", error);
    }

    return ad;
  } catch (error: any) {
    console.error("boostPost error:", error);
    const errorMessage = error?.message || error?.response?.message || error?.type || "Failed to boost post";
    throw new Error(errorMessage);
  }
}

// ============================== GET BOOSTED POSTS
export async function getBoostedPosts() {
  try {
    // NOTE: Some environments may not have isBoosted / boostedUntil attributes yet.
    // To avoid hard 400 errors from Appwrite when attributes are missing,
    // we fall back to a simple "recent posts" query here.
    const posts = await databases.listDocuments(
      appwriteConfig.databaseId,
      appwriteConfig.postCollectionId,
      [Query.orderDesc("$createdAt"), Query.limit(20)]
    );

    return posts;
  } catch (error: any) {
    console.error("getBoostedPosts error:", error);
    return { documents: [] };
  }
}

// ============================== GET USER ADS
export async function getUserAds(userId: string) {
  try {
    if (!appwriteConfig.adsCollectionId) {
      return { documents: [] };
    }

    // NOTE: Some environments may not have userId attribute yet.
    // To avoid Appwrite 400 "Attribute not found" errors, we don't filter by userId in the query.
    // Instead, fetch recent ads; callers can filter client-side if needed.
    const ads = await databases.listDocuments(
      appwriteConfig.databaseId,
      appwriteConfig.adsCollectionId,
      [Query.orderDesc("$createdAt"), Query.limit(50)]
    );

    return ads;
  } catch (error: any) {
    console.error("getUserAds error:", error);
    return { documents: [] };
  }
}

// ============================== GET ACTIVE ADS
export async function getActiveAds() {
  try {
    if (!appwriteConfig.adsCollectionId) {
      return { documents: [] };
    }

    const now = new Date().toISOString();
    const ads = await databases.listDocuments(
      appwriteConfig.databaseId,
      appwriteConfig.adsCollectionId,
      [
        Query.equal("status", "active"),
        Query.greaterThan("endDate", now),
        Query.orderDesc("$createdAt"),
      ]
    );

    return ads;
  } catch (error: any) {
    console.error("getActiveAds error:", error);
    return { documents: [] };
  }
}

// ============================== UPDATE AD STATUS
export async function updateAdStatus(adId: string, status: "active" | "paused" | "completed" | "pending") {
  try {
    if (!appwriteConfig.adsCollectionId) {
      throw new Error("Ads collection ID not configured");
    }

    const updatedAd = await databases.updateDocument(
      appwriteConfig.databaseId,
      appwriteConfig.adsCollectionId,
      adId,
      {
        status: status,
      }
    );

    return updatedAd;
  } catch (error: any) {
    console.error("updateAdStatus error:", error);
    const errorMessage = error?.message || error?.response?.message || error?.type || "Failed to update ad status";
    throw new Error(errorMessage);
  }
}
