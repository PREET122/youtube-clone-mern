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
  },
  {
    title: "Build a MERN Login System",
    category: "Coding",
    thumbnailUrl: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "Register, login, password hashing and JWT in a small project.",
    views: 9800
  },
  {
    title: "CSS Grid Layout Practice",
    category: "Frontend",
    thumbnailUrl: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?auto=format&fit=crop&w=900&q=80",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
    description: "Making a responsive grid with simple CSS.",
    views: 5200
  },
  {
    title: "MongoDB Atlas Setup Hindi",
    category: "Database",
    thumbnailUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "Connecting an Express app with MongoDB Atlas.",
    views: 13400
  },
  {
    title: "Best VS Code Extensions",
    category: "Productivity",
    thumbnailUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=80",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
    description: "Extensions that make coding assignments easier.",
    views: 6800
  },
  {
    title: "Simple JavaScript Interview Questions",
    category: "Coding",
    thumbnailUrl: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?auto=format&fit=crop&w=900&q=80",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "Basic JS questions with beginner friendly answers.",
    views: 17500
  },
  {
    title: "Calm LoFi Study Music",
    category: "Music",
    thumbnailUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=900&q=80",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
    description: "Background music for study and coding.",
    views: 26100
  },
  {
    title: "Day in Life of a Coding Student",
    category: "Lifestyle",
    thumbnailUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "A simple vlog about classes, assignments and coding practice.",
    views: 9100
  },
  {
    title: "Express Middleware Explained",
    category: "Coding",
    thumbnailUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=900&q=80",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
    description: "How middleware works in an Express backend.",
    views: 7900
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

  const priya = await User.create({
    username: "PriyaTech",
    email: "priya@example.com",
    password: "password123",
    avatar: "https://api.dicebear.com/8.x/initials/svg?seed=Priya"
  });

  const rohan = await User.create({
    username: "RohanVlogs",
    email: "rohan@example.com",
    password: "password123",
    avatar: "https://api.dicebear.com/8.x/initials/svg?seed=Rohan"
  });

  const maya = await User.create({
    username: "MayaMusic",
    email: "maya@example.com",
    password: "password123",
    avatar: "https://api.dicebear.com/8.x/initials/svg?seed=Maya"
  });

  const channels = await Channel.insertMany([
    {
      channelName: "Code with John",
      owner: john._id,
      description: "Coding tutorials and simple tech reviews by John Doe.",
      subscribers: [priya._id, rohan._id]
    },
    {
      channelName: "Priya Frontend Lab",
      owner: priya._id,
      description: "React, CSS and frontend practice videos.",
      subscribers: [john._id]
    },
    {
      channelName: "Rohan Student Life",
      owner: rohan._id,
      description: "Study routines, desk setups and student vlogs.",
      subscribers: [john._id, priya._id]
    },
    {
      channelName: "Maya Beats",
      owner: maya._id,
      description: "LoFi music and calm tracks for study.",
      subscribers: [john._id, rohan._id]
    }
  ]);

  const channelByCategory = {
    Coding: channels[0],
    Database: channels[0],
    Frontend: channels[1],
    Lifestyle: channels[2],
    Productivity: channels[2],
    Music: channels[3]
  };

  const videos = await Video.insertMany(
    sampleVideos.map((video) => {
      const channel = channelByCategory[video.category] || channels[0];

      return {
        ...video,
        channel: channel._id,
        uploader: channel.owner
      };
    })
  );

  await Comment.create({
    video: videos[0]._id,
    user: priya._id,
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
