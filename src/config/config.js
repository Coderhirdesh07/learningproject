const config={
    appwriteUrl:String(import.meta.env.VITE_APPWRITE_URL),
    appwriteProjectId:String(import.meta.env.VITE_PROJECT_ID),
    appwriteCollectionID:String(import.meta.env.VITE_COLLECTION_ID),
    appwrtieDatabaseId:String(import.meta.env.VITE_APPWRTE_DATABASE_ID),
    appwriteBucketId:String(import.meta.env.VITE_APPWRITE_BUCKET_ID)
};



export default config;