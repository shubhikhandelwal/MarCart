import config from "../../envImport/config";
import { Client, Account, ID } from "appwrite";

export class AuthService { 
    client = new Client(); 
    account;

    constructor() { 
        this.client
            .setEndpoint(config.appwriteUrl)
            .setProject(config.appwriteProjectId); // Ensure project ID is set
        this.account = new Account(this.client); 
    }

    async createAccount({ email, password, name }) {
        try {
            const userAccount = await this.account.create(ID.unique(), email, password, name);

            // Check if a session already exists
            const existingSession = await this.account.get();
            if (existingSession) {
                console.log("User already logged in:", existingSession);
                return existingSession; // Use existing session instead of creating a new one
            }

            // If no session exists, log in the user
            return await this.login({ email, password });

        } catch (error) {
            if (error.code === 401) {
                return this.login({ email, password }); // Handle missing session error
            } else {
                console.error("Error during signup:", error.message);
                throw error;
            }
        }
    }

    async login({ email, password }) {
        try {
            // Check if user already has an active session
            const existingSession = await this.account.get();
            if (existingSession) {
                console.log("User already has an active session:", existingSession);
                return existingSession;
            }

            return await this.account.createEmailPasswordSession(email, password);
        } catch (error) {
            throw error;
        }
    }

    async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (error) {
            console.log("User session not found:", error.message);
            return null;
        }
    }

    async logOut() {
        try {
            await this.account.deleteSessions();
            localStorage.removeItem("userSession"); // Clear session storage
            console.log("User logged out successfully");
        } catch (error) {
            throw error;
        }
    }
}

const authService = new AuthService();
export default authService;