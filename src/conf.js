const conf = {
    appwriteUrl : String(import.meta.env.VITE_APPWRITE_URL),
    appwriteProjectId : String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
    appwriteDatabaseId : String(import.meta.env.VITE_APPWRITE_DATABASE_ID),
    appwriteBlogInfoId : String(import.meta.env.VITE_APPWRITE_BLOGINFO_ID),
    appwriteUserInfoId : String(import.meta.env.VITE_APPWRITE_USERINFO_ID),
    appwriteSocialLinksId : String(import.meta.env.VITE_APPWRITE_SOCIALLINKS_ID),
    appwriteBucketId : String(import.meta.env.VITE_APPWRITE_BUCKET_ID)
}

export default conf;