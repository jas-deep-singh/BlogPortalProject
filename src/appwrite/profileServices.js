import { Client, Databases, Storage, ID } from "appwrite";
import { conf } from '../components/index'

export class ProfileServices {
    client  = new Client(); 
    databases;
    storage;

    constructor() {
        this.client.setEndpoint(conf.appwriteUrl).setProject(conf.appwriteProjectId);
        this.databases = new Databases(this.client);
        this.storage = new Storage(this.client);
    }
    async createUserProfile({username, bio, profilePicId, userId}) {
        const data = {};
        if(username !== undefined) {
            data.username = username;
        }
        if(bio !== undefined) {
            data.bio = bio;
        }
        if(profilePicId !== undefined) {
            data.profilePicId = profilePicId;
        }
        data.userId = userId.toString();
        try {
            return await this.databases.createDocument(conf.appwriteDatabaseId, conf.appwriteUserInfoId, data.userId, data)
        } catch(error) {
            console.error("appwrite service :: createDocument :: error", error);
            throw error;
        }
    }
    async updateUserProfile(userId, {username, bio, profilePic}) {
        const data = {};
        if(username !== undefined) {
            data.username = username;
        }
        if(bio !== undefined) {
            data.bio = bio;
        }
        if(profilePic !== undefined) {
            data.profilePicId = profilePic;
        }

        try {
            return await this.databases.updateDocument(conf.appwriteDatabaseId, conf.appwriteUserInfoId, userId, {...data});
        } catch(error) {
            console.log("appwrite service :: updateDocument :: error", error);
            throw error;
        }
    }
    async getUserProfile(userId) {
        try {
            return await this.databases.getDocument(conf.appwriteDatabaseId, conf.appwriteUserInfoId, userId);
        } catch(error) {
            console.log("appwrite service :: getDocument :: error", error);
            throw error;
        }
    }
    async updateProfileImage(file) {
        try {
            return await this.storage.createFile(conf.appwriteBucketId, ID.unique, file);
        } catch(error) {
            console.log("appwrite service :: createFile :: error", error);
            throw error;
        }
    }
    async deleteProfileImage(fileId) {
        try {
            await this.storage.deleteFile(conf.appwriteBucketId, fileId);
            return true;
        } catch(error) {
            console.log("appwrite service :: deleteFile :: error", error);
            return false;
        }
    }
}

const profileServices = new ProfileServices();
export default profileServices;