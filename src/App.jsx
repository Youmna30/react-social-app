import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import Login from "./Components/Login/Login";
import Layout from "./Pages/Layout/Layout";
import Signup from "./Components/Signup/Signup";
import HomeLayout from "./Pages/HomeLayout/HomeLayout";
import Feed from "./Components/Feed/Feed";
import Community from "./Components/Community/Community";
import Posts from "./Components/Posts/Posts";
import Saved from "./Components/Saved/Saved";
import AuthContextProvider from "./Context/AuthContext";
import ProtectedRoute from "./Components/protectedRoute/ProtectedRoute";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import SinglePost from "./Components/SinglePost/SinglePost";
import { Toaster } from "react-hot-toast";
import SuggestionFriends from "./Components/SuggestionFriends/SuggestionFriends";
import Profile from "./Components/Profile/Profile";

function App() {
  const router = createBrowserRouter([
    {
      path: "",
      element: <Layout />,
      children: [
        { index: true, element: <Navigate to="/login" replace /> },
        { path: "login", element: <Login /> },
        { path: "signup", element: <Signup /> },
      ],
    },
    {
      path: "/home",
      element: (
        <ProtectedRoute>
          <HomeLayout />
        </ProtectedRoute>
      ),
      children: [
        { index: "/home", element: <Navigate to="feed" replace /> },
        { path: "feed", element: <Feed /> },
        { path: "posts", element: <Posts /> },
        { path: "community", element: <Community /> },
        { path: "saved", element: <Saved /> },
      ],
    },
    {
      path: "/posts/:id",
      element: (
        <ProtectedRoute>
          <SinglePost />
        </ProtectedRoute>
      ),
    },
    {
      path: "/suggestions",
      element: (
        <ProtectedRoute>
          <SuggestionFriends />
        </ProtectedRoute>
      ),
    },
    {
      path: "/profile",
      element: (
        <ProtectedRoute>
          <Profile />
        </ProtectedRoute>
      ),
    },
    { path: "*", element: <Navigate to="/login" replace /> },
  ]);
  const query = new QueryClient();
  return (
    <AuthContextProvider>
      <QueryClientProvider client={query}>
        <RouterProvider router={router} />
        <Toaster />
      </QueryClientProvider>
    </AuthContextProvider>
  );
}

export default App;
