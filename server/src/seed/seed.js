import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";
import Channel from "../models/Channel.js";
import Video from "../models/Video.js";
import Comment from "../models/Comment.js";

dotenv.config();

const sampleVideos = [
  {
    title: "Learn React in 30 Minutes",
    category: "Coding",
    thumbnailUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "A quick tutorial to get started with React.",
    views: 15200
  },
  {
    title: "Easy Node API Project",
    category: "Coding",
    thumbnailUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
    description: "Making a small Express API with routes and controllers.",
    views: 8600
  },
  {
    title: "Budget Study Desk Setup",
    category: "Lifestyle",
    thumbnailUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "Simple desk setup ideas for students.",
    views: 4300
  },
  {
    title: "MongoDB Basics for Beginners",
    category: "Database",
    thumbnailUrl: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=900&q=80",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
    description: "Collections, documents, and simple queries explained.",
    views: 11200
  },
  {
    title: "Morning Productivity Routine",
    category: "Productivity",
    thumbnailUrl: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&w=900&q=80",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "A regular student morning routine.",
    views: 3900
  },
  {
    title: "React Router Full Walkthrough",
    category: "Frontend",
    thumbnailUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
    description: "Routes, params and navigation in React Router.",
    views: 7400
  }
];

async function seed() {
  await connectDB();

  await Promise.all([
    User.deleteMany(),
    Channel.deleteMany(),
    Video.deleteMany(),
    Comment.deleteMany()
  ]);

  const john = await User.create({
    username: "JohnDoe",
    email: "john@example.com",
    password: "password123",
    avatar: "https://api.dicebear.com/8.x/initials/svg?seed=John"
  });

  const channel = await Channel.create({
    channelName: "Code with John",
    owner: john._id,
    description: "Coding tutorials and simple tech reviews by John Doe.",
    subscribers: 5200
  });

  const videos = await Video.insertMany(
    sampleVideos.map((video) => ({
      ...video,
      channel: channel._id,
      uploader: john._id
    }))
  );

  await Comment.create({
    video: videos[0]._id,
    user: john._id,
    text: "This is the sample comment from the seed file."
  });

  console.log("Database seeded");
  await mongoose.connection.close();
}

seed().catch(async (error) => {
  console.error(error);
  await mongoose.connection.close();
  process.exit(1);
});
