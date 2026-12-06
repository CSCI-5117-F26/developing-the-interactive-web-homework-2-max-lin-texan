import { MONGODB_URI } from '$app/env/private';
import { attachDatabasePool } from '@vercel/functions';
import { MongoClient } from 'mongodb';

export const mongoClient = new MongoClient(MONGODB_URI);
attachDatabasePool(mongoClient);

export const db = mongoClient.db('taskspace');
