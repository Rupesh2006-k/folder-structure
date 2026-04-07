import mongoose from 'mongoose'
const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/ytauthDB')
    console.log('MongoDB Connected!')
  } catch (error) {
    console.error('Connection failed:', error)
    process.exit(1)
  }
}

export default connectDB
