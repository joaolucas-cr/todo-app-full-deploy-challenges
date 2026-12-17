import { MongoClient } from 'mongodb'

const mongodbUrl = process.env.DB_URL || "mongodb://root:example@localhost:27017"
const mongoClient = new MongoClient(mongodbUrl)

const collectionName = "todos-collection"
const mongoCollection = mongoClient.db().collection(collectionName)

const connectDB = async () => {
    await mongoClient.connect()
}


export { mongoCollection, connectDB }
