import conf from "../conf/conf";
import {Client, ID, Databases, Query} from 'appwrite'
import type {ClientsDocument} from '../type/type'

type CreateDataType = {
    name:string,
    email:string,
    project:string,
    phone:string,
    userId:string,
    userName:string
}

export class ClientDBservice {
    client = new Client();
    databases;

    constructor(){
        this.client
            .setEndpoint(conf.appwriteUrlApiEndpoint)
            .setProject(conf.appwriteProjectId)
        this.databases = new Databases(this.client)
    }

    async createData ({name,email,project,phone,userId,userName}:CreateDataType) {
        try {
            return await this.databases.createDocument<ClientsDocument>(
                conf.appwriteDatabaseId,
                conf.appwriteClientId,
                ID.unique(),
                {
                    name,
                    email,
                    project,
                    phone,
                    userId,
                    userName
                }
            )
        } catch (error) {
            throw error
        }
    }

    async getClientList (userId: string) {
        try {
            return await this.databases.listDocuments<ClientsDocument>(
                conf.appwriteDatabaseId,
                conf.appwriteClientId,
                [
                    Query.equal('userId', userId)
                ]
            )
        } catch (error) {
            throw error
        }
    }

    async deleteClient(id: string) {
        try {
            await this.databases.deleteDocument(
                conf.appwriteDatabaseId,
                conf.appwriteClientId,
                id
            )
            return true
        } catch (error) {
            throw error
        }
    }
}

const clientDBservice = new ClientDBservice();
export default clientDBservice;