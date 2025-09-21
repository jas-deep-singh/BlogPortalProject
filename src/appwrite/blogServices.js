import { Client, Databases, Storage, ID, Query } from 'appwrite';
import { conf } from '../components/index';

export class BlogServices {
    client = new Client();
    databases;
    storage; 

    constructor() {
        this.client.setEndpoint(conf.appwriteUrl).setProject(conf.appwriteProjectId);
        this.databases = new Databases(this.client);
        this.storage = new Storage(this.client);
    }
    async createBlog({blogId, title, content, slug, coverImageId, state, userId}) {
        try {
            return await this.databases.createDocument(conf.appwriteDatabaseId, conf.appwriteBlogInfoId, blogId, { title, content, slug, coverImageId, state, userId });
        } catch(error) {
            console.error("appwrite service :: createDocument :: error", error);
            throw error;
        }
    }
    async updateBlog(blogId, {title, content, slug, coverImageId, state, userId}) {
        console.log("hello");
        try {
            return await this.databases.updateDocument(conf.appwriteDatabaseId, conf.appwriteBlogInfoId, blogId, { title, content, slug, coverImageId, state, userId });
        } catch(error) {
            console.error("appwrite service :: updateDocument :: error", error);
            throw error;
        }
    }
    async deleteBlog(slug) {
        try {
            await this.databases.deleteDocument(conf.appwriteDatabaseId, conf.appwriteBlogInfoId, slug);
            return true;
        } catch(error) {
            console.error("appwrite service :: deleteDocument :: error", error);
            return false;
        }
    }
    async getBlog(slug) {
        try {
            return await this.databases.getDocument(conf.appwriteDatabaseId, conf.appwriteBlogInfoId, slug);
        } catch(error) {
            console.error("appwrite service :: getDocument :: error", error);
            return false;
        }
    }
    async getAllBlogs() {
        try {
            return await this.databases.listDocuments(conf.appwriteDatabaseId, conf.appwriteBlogInfoId);
        } catch(error) {
            console.error("appwrite service :: listDocuments :: error", error);
            return false;
        }
    }
    async uploadBlogImage(file) {
        try {
            return await this.storage.createFile(conf.appwriteBucketId, ID.unique(), file);
        } catch(error) {
            console.error("appwrite service :: createFile :: error", error);
            return false;
        }
    }
    async deleteBlogImage(fileId) {
        try {
            await this.storage.deleteFile(conf.appwriteBucketId, fileId);
            return true;
        } catch(error) {
            console.error("appwrite service :: deleteFile :: error", error);
            return false;
        }
    }
    previewBlog(fileId) {
        try {
            if(!fileId) {
                return null;
            }
            return this.storage.getFileView(conf.appwriteBucketId, fileId);
        } catch(error) {
            console.error("appwrite service :: getFileView :: error", error);
            return false;
        }
    }
}

const blogServices = new BlogServices();
export default blogServices;