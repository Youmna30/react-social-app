import axios from "axios";
import React, { useContext } from "react";
import { authContext } from "../../Context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import Loading from "../Loading/Loading";
import Error from "../Error/Error";
import PostCard from "../PostCard/PostCard";
import PostProfile from "../PostProfile/PostProfile";

function State({ isError, isLoading, data, error, profile }) {
  if (isLoading) {
    return <Loading posts={true} />;
  }
  if (isError) {
    return <Error errorMessage={error.message} />;
  }
  if (data?.data.data.posts?.length > 0) {
    if (profile) {
      return data.data.data.posts.map((post) => (
        <PostProfile key={post.id} post={post} />
      ));
    } else {
      return data.data.data.posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ));
    }
  }
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500 shadow-sm">
      No posts yet. Be the first one to publish.
    </div>
  );
}
const Posts = ({ profile = false }) => {
  const { userId } = useContext(authContext);
  function getMyPosts() {
    return axios.get(
      `https://route-posts.routemisr.com/users/${userId}/posts`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
  }
  const { data, isLoading, isError, error } = useQuery({
    queryFn: getMyPosts,
    queryKey: ["getMyPosts", userId],
  });
  return (
    <State
      isError={isError}
      isLoading={isLoading}
      data={data}
      error={error}
      profile={profile}
    />
  );
};

export default Posts;
