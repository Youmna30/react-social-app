import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import Loading from "../Loading/Loading";
import Error from "../Error/Error";
import PostCard from "../PostCard/PostCard";
import { useParams } from "react-router-dom";
import HomeNavBar from "../HomeNavBar/HomeNavBar";

const SinglePost = () => {
  const { id } = useParams();
  function getSinglePost() {
    return axios.get(`https://route-posts.routemisr.com/posts/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
  }
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["getSinglePost", id],
    queryFn: getSinglePost,
  });

  if (isLoading) {
    return (
      <>
        <HomeNavBar />
        <div className="mx-auto max-w-7xl px-3 py-3.5">
          <Loading singlePost={true} />
        </div>
      </>
    );
  }
  if (isError) {
    return (
      <>
        <HomeNavBar />
        <div className="mx-auto max-w-7xl px-3 py-3.5">
          <Error errorMessage={error.message} />
        </div>
      </>
    );
  }
  return (
    <>
      <HomeNavBar />
      <div className="mx-auto max-w-7xl px-3 py-3.5">
        <PostCard post={data?.data.data.post} isSinglePost={true} />
      </div>
    </>
  );
};

export default SinglePost;
