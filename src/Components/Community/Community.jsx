import React, { use, useEffect, useState } from "react";
import PostCard from "../PostCard/PostCard";
import axios from "axios";
import Loading from "../Loading/Loading";
import Error from "../Error/Error";
import { useQuery } from "@tanstack/react-query";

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
      No community yet.Be the first one to publish.
    </div>
  );
}

const Community = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["getAllPosts"],
    queryFn: getAllPosts,
  });

  function getAllPosts() {
    return axios.get("https://route-posts.routemisr.com/posts", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
  }

  return (
    <State isError={isError} isLoading={isLoading} data={data} error={error} />
  );
};

export default Community;
