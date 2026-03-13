import axios from "axios";
import React, { useContext } from "react";
import { authContext } from "../../Context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import Loading from "../Loading/Loading";
import Error from "../Error/Error";
import PostCard from "../PostCard/PostCard";

function State({ isError, isLoading, data, error }) {
  if (isLoading) {
    return <Loading posts={true} />;
  }
  if (isError) {
    return <Error errorMessage={error.message} />;
  }
  if (data?.data.data.bookmarks?.length > 0) {
    return data.data.data.bookmarks.map((post) => (
      <PostCard key={post.id} post={post} />
    ));
  }
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500 shadow-sm">
      No Saved yet. Be the first one to publish.
    </div>
  );
}

const Saved = () => {
  function getSavedPosts() {
    return axios.get(`https://route-posts.routemisr.com/users/bookmarks`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
  }
  const { data, isLoading, isError, error } = useQuery({
    queryFn: getSavedPosts,
    queryKey: ["getSavedPosts"],
  });
  

  return (
    <State isError={isError} isLoading={isLoading} data={data} error={error} />
  );
};

export default Saved;
