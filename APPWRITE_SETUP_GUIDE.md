# Appwrite Setup Guide for SocialWave MVP

## 📋 Phase 1: Comments & Ads Manager Setup

### 🗄️ 1. COMMENTS Collection Setup

#### Step 1: Create Comments Collection
1. Go to your Appwrite Dashboard → Databases → Your Database
2. Click **"Create Collection"**
3. Collection ID: `comments` (or copy the generated ID)
4. Name: `Comments`

#### Step 2: Add Attributes to Comments Collection

Click **"Create Attribute"** for each of the following:

##### 1. **postId** (Relationship) - Links comment to post

**Step-by-step instructions:**

1. Click **"Create Attribute"** button
2. **Key**: Enter `postId` (or copy the generated key)
3. **Type**: Select **"Relationship"** from the dropdown
4. **Relationship Type**: 
   - Select **"Two-way relationship"** ✅
   - This creates relation columns in both `comments` and `posts` collections
5. **Related Table**: 
   - Click the dropdown
   - Select `posts` (your posts collection)
6. **Column Key**: 
   - Enter `posts` (this is the attribute name in the comments collection)
   - Allowed characters: a-z, A-Z, 0-9, -, .
7. **Relation**: 
   - Enter `comments` (this is the attribute name that will be created in the posts collection)
   - This allows posts to access their comments
8. **On deleting a row**: 
   - Select **"Cascade"** (when a post is deleted, all its comments are deleted)
   - OR select **"Set Null"** (comments remain but postId becomes null)
   - OR select **"Restrict"** (prevents post deletion if it has comments)
   - **Recommended**: **"Cascade"** (delete comments when post is deleted)
9. **Required**: ✅ Check the box (a comment must belong to a post)
10. Click **"Create"** button

**Summary:**
- Key: `postId`
- Type: Relationship
- Relationship Type: **Two-way relationship**
- Related Table: `posts`
- Column Key: `posts`
- Relation: `comments`
- On deleting a row: **Cascade** (recommended)
- Required: ✅ Yes

##### 2. **userId** (Relationship) - Links comment to user

**Step-by-step instructions:**

1. Click **"Create Attribute"** button
2. **Key**: Enter `userId` (or copy the generated key)
3. **Type**: Select **"Relationship"** from the dropdown
4. **Relationship Type**: 
   - Select **"Two-way relationship"** ✅
   - This creates relation columns in both `comments` and `users` collections
5. **Related Table**: 
   - Click the dropdown
   - Select `users` (your users collection)
6. **Column Key**: 
   - Enter `users` (this is the attribute name in the comments collection)
   - Allowed characters: a-z, A-Z, 0-9, -, .
7. **Relation**: 
   - Enter `userComments` (this is the attribute name that will be created in the users collection)
   - This allows users to access their comments
   - Optional: You can leave it blank for one-way relationship
8. **On deleting a row**: 
   - Select **"Cascade"** (when a user is deleted, all their comments are deleted)
   - OR select **"Set Null"** (comments remain but userId becomes null - NOT recommended)
   - OR select **"Restrict"** (prevents user deletion if they have comments)
   - **Recommended**: **"Cascade"** (delete comments when user is deleted)
9. **Required**: ✅ Check the box (a comment must belong to a user)
10. Click **"Create"** button

**Summary:**
- Key: `userId`
- Type: Relationship
- Relationship Type: **Two-way relationship**
- Related Table: `users`
- Column Key: `users`
- Relation: `userComments`
- On deleting a row: **Cascade** (recommended)
- Required: ✅ Yes

3. **text** (String)
   - Type: String
   - Size: 10000 (for long comments)
   - Required: ✅ Yes
   - Array: ❌ No

4. **createdAt** (Auto-generated)
   - This is automatically created by Appwrite as `$createdAt`

5. **updatedAt** (Auto-generated)
   - This is automatically created by Appwrite as `$updatedAt`

#### Step 3: Set Permissions for Comments Collection

Go to **Permissions** tab in your Comments collection:

**How Appwrite Permissions Work:**
1. Click **"Create Permission"** button
2. First, you select the **Permission Type** (Read, Create, Update, or Delete)
3. Then, you select the **Role** (who has this permission)
4. Optionally, you can add **Rules** (conditions for when this permission applies)

##### 1. **Read Permissions** - Anyone can read comments

**Step-by-step instructions:**

1. Click **"Create Permission"** button
2. **Permission Type**: Select **"Read"** ✅
3. **Roles**: Select one or more of the following:
   - ✅ **"any"** - Anyone (even guests) can read comments
   - OR ✅ **"All Users"** - Only authenticated users can read
   - OR ✅ **"All Guests"** - Only non-authenticated users (not recommended)
   - OR Custom role (if you've created one)
   - **Recommended**: **"any"** (everyone can see comments on posts)
4. **Rules**: Leave empty (no conditions)
5. Click **"Create"** button

**Summary:**
- Permission: Read
- Role: **"any"** (recommended) or **"All Users"**
- Rules: None

##### 2. **Create Permissions** - Authenticated users can create comments

**Step-by-step instructions:**

1. Click **"Create Permission"** button
2. **Permission Type**: Select **"Create"** ✅
3. **Roles**: 
   - ✅ **"All Users"** - Only authenticated users can create comments
   - **Recommended**: **"All Users"** (must be logged in to comment)
4. **Rules**: Leave empty (no conditions)
5. Click **"Create"** button

**Summary:**
- Permission: Create
- Role: **"All Users"**
- Rules: None

##### 3. **Update Permissions** - Users can only update their own comments

**Step-by-step instructions:**

1. Click **"Create Permission"** button
2. **Permission Type**: Select **"Update"** ✅
3. **Roles**: 
   - ✅ **"All Users"** - Authenticated users can update
4. **Rules**: 
   - Click **"Add Rule"** button
   - **Rule**: Enter `userId = $userId`
   - This means: "Users can only update comments where the comment's userId equals their own userId"
   - Explanation: `userId` is the comment's userId attribute, `$userId` is the current logged-in user's ID
5. Click **"Create"** button

**Summary:**
- Permission: Update
- Role: **"All Users"**
- Rules: `userId = $userId` ✅

##### 4. **Delete Permissions** - Users can only delete their own comments

**Step-by-step instructions:**

1. Click **"Create Permission"** button
2. **Permission Type**: Select **"Delete"** ✅
3. **Roles**: 
   - ✅ **"All Users"** - Authenticated users can delete
4. **Rules**: 
   - Click **"Add Rule"** button
   - **Rule**: Enter `userId = $userId`
   - This means: "Users can only delete comments where the comment's userId equals their own userId"
5. Click **"Create"** button

**Summary:**
- Permission: Delete
- Role: **"All Users"**
- Rules: `userId = $userId` ✅

**Note on Rules:**
- Rules use Appwrite's query syntax
- `userId` refers to the attribute in the current document (comment)
- `$userId` is a special variable that represents the currently logged-in user's ID
- Other rule examples:
  - `userId = $userId` - User owns the document
  - `status = "active"` - Document has specific status
  - `createdAt >= "2024-01-01"` - Date comparison

---

### 📊 2. Update POSTS Collection (Add Comment Count)

Go to your existing **Posts** collection:

1. Click **"Create Attribute"**

2. **commentCount** (Integer)
   - Type: Integer
   - Size: Default
   - Required: ❌ No (will default to 0)
   - Default: `0`
   - Array: ❌ No

**Note:** Alternatively, you can calculate comment count dynamically using queries (no need to store it).

---

### 🚀 3. ADS MANAGER Collection Setup

#### Step 1: Create Ads Collection
1. Go to your Appwrite Dashboard → Databases → Your Database
2. Click **"Create Collection"**
3. Collection ID: `ads` (or copy the generated ID)
4. Name: `Ads Manager`

#### Step 2: Add Attributes to Ads Collection

Click **"Create Attribute"** for each of the following:

##### 1. **userId** (Relationship) - Links ad to user who created it

**Step-by-step instructions:**

1. Click **"Create Attribute"** button
2. **Key**: Enter `userId` (or copy the generated key)
3. **Type**: Select **"Relationship"** from the dropdown
4. **Relationship Type**: 
   - Select **"Two-way relationship"** ✅
   - OR select **"One-way relationship"** if you don't need users to access their ads directly
   - **Recommended**: **"Two-way relationship"** (allows users to see their ads)
5. **Related Table**: 
   - Click the dropdown
   - Select `users` (your users collection)
6. **Column Key**: 
   - Enter `users` (this is the attribute name in the ads collection)
   - Allowed characters: a-z, A-Z, 0-9, -, .
7. **Relation**: 
   - Enter `adsManager` (this is the attribute name that will be created in the users collection)
   - This allows users to access their ads via `user.adsManager`
   - If One-way: Leave blank or don't fill this field
8. **On deleting a row**: 
   - Select **"Cascade"** (when a user is deleted, all their ads are deleted)
   - OR select **"Set Null"** (ads remain but userId becomes null)
   - OR select **"Restrict"** (prevents user deletion if they have ads)
   - **Recommended**: **"Cascade"** (delete ads when user is deleted)
9. **Required**: ✅ Check the box (an ad must belong to a user)
10. Click **"Create"** button

**Summary:**
- Key: `userId`
- Type: Relationship
- Relationship Type: **Two-way relationship** (recommended)
- Related Table: `users`
- Column Key: `users`
- Relation: `adsManager`
- On deleting a row: **Cascade** (recommended)
- Required: ✅ Yes

##### 2. **postId** (Relationship) - Links ad to post (optional, null for product ads)

**Step-by-step instructions:**

1. Click **"Create Attribute"** button
2. **Key**: Enter `postId` (or copy the generated key)
3. **Type**: Select **"Relationship"** from the dropdown
4. **Relationship Type**: 
   - Select **"Two-way relationship"** ✅
   - OR select **"One-way relationship"** if you don't need posts to access their ads directly
   - **Recommended**: **"Two-way relationship"**
5. **Related Table**: 
   - Click the dropdown
   - Select `posts` (your posts collection)
6. **Column Key**: 
   - Enter `posts` (this is the attribute name in the ads collection)
   - Allowed characters: a-z, A-Z, 0-9, -, .
7. **Relation**: 
   - Enter `postAds` (this is the attribute name that will be created in the posts collection)
   - This allows posts to access their ads via `post.postAds`
   - If One-way: Leave blank
8. **On deleting a row**: 
   - Select **"Cascade"** (when a post is deleted, all its ads are deleted)
   - OR select **"Set Null"** (ads remain but postId becomes null - recommended for product ads)
   - OR select **"Restrict"** (prevents post deletion if it has ads)
   - **Recommended**: **"Set Null"** (allows ads to exist without posts for product ads)
9. **Required**: ❌ Leave unchecked (postId can be null for product ads)
10. Click **"Create"** button

**Summary:**
- Key: `postId`
- Type: Relationship
- Relationship Type: **Two-way relationship** (recommended)
- Related Table: `posts`
- Column Key: `posts`
- Relation: `postAds`
- On deleting a row: **Set Null** (recommended - allows product ads without posts)
- Required: ❌ No

3. **type** (String)
   - Type: String
   - Size: 50
   - Required: ✅ Yes
   - Array: ❌ No
   - Enum: `post`, `product`
   - Default: `post`

4. **status** (String)
   - Type: String
   - Size: 50
   - Required: ✅ Yes
   - Array: ❌ No
   - Enum: `active`, `paused`, `completed`, `pending`
   - Default: `pending`

5. **budget** (Integer)
   - Type: Integer
   - Size: Default
   - Required: ✅ Yes
   - Array: ❌ No
   - Default: `0`
   - Description: Budget in cents (e.g., 1000 = $10.00)

6. **spent** (Integer)
   - Type: Integer
   - Size: Default
   - Required: ❌ No
   - Array: ❌ No
   - Default: `0`
   - Description: Amount spent in cents

7. **duration** (Integer)
   - Type: Integer
   - Size: Default
   - Required: ✅ Yes
   - Array: ❌ No
   - Default: `7`
   - Description: Duration in days

8. **startDate** (DateTime)
   - Type: DateTime
   - Required: ✅ Yes
   - Array: ❌ No

9. **endDate** (DateTime)
   - Type: DateTime
   - Required: ✅ Yes
   - Array: ❌ No

10. **targetAudience** (String - JSON)
    - Type: String
    - Size: 1000
    - Required: ❌ No
    - Array: ❌ No
    - Description: JSON string for target audience filters
    - Example: `{"age": "18-35", "interests": ["tech", "social"]}`

11. **productName** (String)
    - Type: String
    - Size: 255
    - Required: ❌ No (required only if type is "product")
    - Array: ❌ No

12. **productDescription** (String)
    - Type: String
    - Size: 5000
    - Required: ❌ No
    - Array: ❌ No

13. **productPrice** (Integer)
    - Type: Integer
    - Size: Default
    - Required: ❌ No
    - Array: ❌ No
    - Description: Price in cents

14. **productImageUrl** (String)
    - Type: String
    - Size: 1000
    - Required: ❌ No
    - Array: ❌ No

15. **productLink** (String)
    - Type: String
    - Size: 1000
    - Required: ❌ No
    - Array: ❌ No
    - Description: Product purchase/landing page URL

16. **impressions** (Integer)
    - Type: Integer
    - Size: Default
    - Required: ❌ No
    - Array: ❌ No
    - Default: `0`

17. **clicks** (Integer)
    - Type: Integer
    - Size: Default
    - Required: ❌ No
    - Array: ❌ No
    - Default: `0`

#### Step 3: Set Permissions for Ads Collection

Go to **Permissions** tab in your Ads collection:

**How Appwrite Permissions Work:**
1. Click **"Create Permission"** button
2. First, you select the **Permission Type** (Read, Create, Update, or Delete)
3. Then, you select the **Role** (who has this permission)
4. Optionally, you can add **Rules** (conditions for when this permission applies)

##### 1. **Read Permissions** - Anyone can read active ads

**Step-by-step instructions:**

1. Click **"Create Permission"** button
2. **Permission Type**: Select **"Read"** ✅
3. **Roles**: Select one or more of the following:
   - ✅ **"any"** - Anyone (even guests) can read ads
   - OR ✅ **"All Users"** - Only authenticated users can read
   - OR ✅ **"All Guests"** - Only non-authenticated users (not recommended)
   - OR Custom role (if you've created one)
   - **Recommended**: **"any"** (everyone can see active ads)
4. **Rules**: Leave empty (no conditions)
   - OR add rule: `status = "active"` if you only want active ads visible
5. Click **"Create"** button

**Summary:**
- Permission: Read
- Role: **"any"** (recommended) or **"All Users"**
- Rules: None (or `status = "active"` to filter only active ads)

##### 2. **Create Permissions** - Authenticated users can create ads

**Step-by-step instructions:**

1. Click **"Create Permission"** button
2. **Permission Type**: Select **"Create"** ✅
3. **Roles**: 
   - ✅ **"All Users"** - Only authenticated users can create ads
   - **Recommended**: **"All Users"** (must be logged in to create ads)
4. **Rules**: Leave empty (no conditions)
5. Click **"Create"** button

**Summary:**
- Permission: Create
- Role: **"All Users"**
- Rules: None

##### 3. **Update Permissions** - Users can only update their own ads

**Step-by-step instructions:**

1. Click **"Create Permission"** button
2. **Permission Type**: Select **"Update"** ✅
3. **Roles**: 
   - ✅ **"All Users"** - Authenticated users can update
4. **Rules**: 
   - Click **"Add Rule"** button
   - **Rule**: Enter `userId = $userId`
   - This means: "Users can only update ads where the ad's userId equals their own userId"
   - Explanation: `userId` is the ad's userId attribute, `$userId` is the current logged-in user's ID
5. Click **"Create"** button

**Summary:**
- Permission: Update
- Role: **"All Users"**
- Rules: `userId = $userId` ✅

##### 4. **Delete Permissions** - Users can only delete their own ads

**Step-by-step instructions:**

1. Click **"Create Permission"** button
2. **Permission Type**: Select **"Delete"** ✅
3. **Roles**: 
   - ✅ **"All Users"** - Authenticated users can delete
4. **Rules**: 
   - Click **"Add Rule"** button
   - **Rule**: Enter `userId = $userId`
   - This means: "Users can only delete ads where the ad's userId equals their own userId"
5. Click **"Create"** button

**Summary:**
- Permission: Delete
- Role: **"All Users"**
- Rules: `userId = $userId` ✅

**Note on Roles:**
- **"any"** - Anyone (including guests/non-authenticated users)
- **"All Users"** - Only authenticated/logged-in users
- **"All Guests"** - Only non-authenticated users (rarely used)
- **"select user"** - Specific user (for custom permissions)
- **"select teams"** - Members of a specific team
- **"label"** - Users with a specific label (custom roles)
- **"custom permissions"** - Custom permission strings

---

### 🔗 4. Update POSTS Collection (Add Boosted Flag)

Go to your existing **Posts** collection:

1. Click **"Create Attribute"**

2. **isBoosted** (Boolean)
   - Type: Boolean
   - Required: ❌ No
   - Default: `false`
   - Array: ❌ No

3. **boostedUntil** (DateTime)
   - Type: DateTime
   - Required: ❌ No
   - Array: ❌ No
   - Description: Date when boost expires

---

### ⚙️ 5. Environment Variables

Add these to your `.env.local` file:

```env
VITE_APPWRITE_COMMENT_COLLECTION_ID=your_comments_collection_id
VITE_APPWRITE_ADS_COLLECTION_ID=your_ads_collection_id
```

---

### 📝 6. Indexes (Optional but Recommended)

#### Comments Collection Indexes:
1. **postId** index for faster comment queries by post
2. **userId** index for faster comment queries by user
3. **createdAt** index for sorting by date

#### Ads Collection Indexes:
1. **userId** index for faster ad queries by user
2. **status** index for filtering active ads
3. **type** index for filtering by type
4. **endDate** index for filtering expired ads

**To create indexes:**
1. Go to your collection
2. Click **"Indexes"** tab
3. Click **"Create Index"**
4. Select attribute(s) and sort order
5. Click **"Create"**

---

## 📚 Understanding Relationships in Appwrite

### Relationship Types Explained

#### **One-way Relationship**
- Creates a relationship column **only in the current collection** (e.g., `comments` collection)
- The related collection (e.g., `posts` collection) does **NOT** get a reverse relationship column
- Use when: You only need to access the related document from one direction
- Example: `comment.posts` exists, but `post.comments` does NOT exist automatically
- **Relation field**: Can be left blank (no reverse relationship created)

#### **Two-way Relationship**
- Creates relationship columns **in BOTH collections**
- You can access from both directions
- Use when: You want bidirectional access (recommended for most cases)
- Example: `comment.posts` exists AND `post.comments` exists
- **Relation field**: Required - this is the attribute name in the related collection

### On Deleting a Row - Options Explained

When a related document is deleted, what happens to this relationship?

1. **Cascade** - Delete all related documents
   - Example: When a post is deleted, all its comments are deleted
   - Use when: Related documents don't make sense without the parent
   - ⚠️ **Warning**: This permanently deletes data

2. **Set Null** - Set relationship to null, keep related documents
   - Example: When a post is deleted, comments remain but `postId` becomes `null`
   - Use when: Related documents can exist independently
   - Good for: Optional relationships (like `postId` in ads - ads can exist without posts)

3. **Restrict** - Prevent deletion if related documents exist
   - Example: Cannot delete a post if it has comments
   - Use when: You want to prevent accidental data loss
   - Good for: Required relationships where data integrity is critical

### Column Key vs Relation Explained

- **Column Key**: The attribute name **in the current collection** (the one you're creating)
  - Example: In `comments` collection, `postId` relationship has column key `posts`
  - This means: `comment.posts` gives you the post document

- **Relation**: The attribute name **in the related collection** (the reverse relationship)
  - Example: In `comments` collection, `postId` relationship has relation `comments`
  - This means: `post.comments` gives you all comments for that post
  - Only used for **Two-way relationships**

### Permissions Roles Explained

When creating permissions in Appwrite, you can select from these roles:

1. **"any"** - Anyone (including guests/non-authenticated users)
   - Use for: Public content that anyone should see
   - Example: Reading public posts, comments

2. **"All Users"** - Only authenticated/logged-in users
   - Use for: Content that requires login
   - Example: Creating posts, comments (must be logged in)

3. **"All Guests"** - Only non-authenticated users
   - Use for: Rare cases where guests need special permissions
   - Example: Guest preview features

4. **"select user"** - Specific user ID
   - Use for: Custom permissions for individual users
   - Example: Admin-only features for specific users

5. **"select teams"** - Members of a specific team
   - Use for: Team-based permissions
   - Example: Team admins can manage team content

6. **"label"** - Users with a specific label
   - Use for: Custom role-based permissions
   - Example: Users with "premium" label can access premium features

7. **"custom permissions"** - Custom permission strings
   - Use for: Advanced permission scenarios
   - Example: Custom permission scopes

### Rules Explained

Rules add conditions to permissions. Common patterns:

- `userId = $userId` - User owns the document
  - `userId` = attribute in the document
  - `$userId` = current logged-in user's ID
  - Example: Users can only update their own comments

- `status = "active"` - Document has specific status
  - Example: Only show active ads

- `createdAt >= "2024-01-01"` - Date comparison
  - Example: Only show recent posts

- `userId = $userId AND status = "active"` - Multiple conditions
  - Example: User can only delete their own active ads

---

### ✅ Verification Checklist

After setup, verify:
- [ ] Comments collection created with all attributes
- [ ] Comments collection permissions set correctly
- [ ] Posts collection has `commentCount` attribute (optional)
- [ ] Posts collection has `isBoosted` and `boostedUntil` attributes
- [ ] Ads collection created with all attributes
- [ ] Ads collection permissions set correctly
- [ ] Environment variables updated
- [ ] Collection IDs copied to environment variables

---

## 🎯 Quick Reference

### Collection IDs Needed:
- Posts Collection ID: `VITE_APPWRITE_POST_COLLECTION_ID` ✅ (already have)
- Comments Collection ID: `VITE_APPWRITE_COMMENT_COLLECTION_ID` ⚠️ (new)
- Ads Collection ID: `VITE_APPWRITE_ADS_COLLECTION_ID` ⚠️ (new)
- Users Collection ID: `VITE_APPWRITE_USER_COLLECTION_ID` ✅ (already have)

### Relationships:
- **Comments** → **Posts**: One-to-Many
- **Comments** → **Users**: Many-to-One
- **Ads** → **Posts**: Many-to-One (optional)
- **Ads** → **Users**: Many-to-One

---

## 🚨 Troubleshooting

### Issue: "Unknown attribute" error
**Solution:** Make sure you've added all attributes in Appwrite Dashboard before using them in code.

### Issue: Permission denied when creating comment
**Solution:** Check that Create permission is set for `users` role in Comments collection.

### Issue: Can't query comments by postId
**Solution:** Make sure the relationship is set up correctly and the attribute is named `postId` in the relationship.

### Issue: Can't update own comment
**Solution:** Add permission rule `userId = $userId` for Update permission.

---

## 📚 Next Steps

After completing this setup:
1. ✅ Update `src/lib/appwrite/config.ts` with new collection IDs
2. ✅ Add comment API functions to `src/lib/appwrite/api.ts`
3. ✅ Add ads API functions to `src/lib/appwrite/api.ts`
4. ✅ Create comment components
5. ✅ Create ads manager page

