import {
    BETTER_AUTH_SECRET,
    BETTER_AUTH_URL,
    GITHUB_CLIENT_ID,
    GITHUB_CLIENT_SECRET
} from '$app/env/private';
import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { db, mongoClient } from '#lib/mongo.server.ts';

export const auth = betterAuth({
    database: mongodbAdapter(db, { client: mongoClient }),
    secret: BETTER_AUTH_SECRET,
    baseURL: BETTER_AUTH_URL,
    socialProviders: {
        github: {
            clientId: GITHUB_CLIENT_ID,
            clientSecret: GITHUB_CLIENT_SECRET
        }
    }
});