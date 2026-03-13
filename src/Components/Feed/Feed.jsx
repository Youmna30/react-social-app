import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import Error from "../Error/Error";
import Loading from "../Loading/Loading";
import PostCard from "../PostCard/PostCard";

function State({ isError, isLoading, data, error }) {
  if (isLoading) {
    return <Loading posts={true} />;
  }
  if (isError) {
    return <Error errorMessage={error.message} />;
  }
  if (data?.data.data.posts?.length > 0) {
    return data.data.data.posts.map((post) => (
      <PostCard key={post.id} post={post} />
    ));
  }
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500 shadow-sm">
      No feed yet. Be the first one to publish.
    </div>
  );
}

const Feed = () => {
  function getAllFeed() {
    return axios.get("https://route-posts.routemisr.com/posts/feed", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      params: {
        only: "following",
      },
    });
  }
  const { data, isLoading, isError, error } = useQuery({
    queryFn: getAllFeed,
    queryKey: ["getAllFeed"],
  });

  return (
    <State isError={isError} isLoading={isLoading} data={data} error={error} />
  );
};

export default Feed;
