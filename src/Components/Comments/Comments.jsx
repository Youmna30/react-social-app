import React from "react";
import CommentHeader from "../CommentHeader/CommentHeader";
import CommentBody from "../CommentBody/CommentBody";
import CreateComment from "../CreateComment/CreateComment";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import Loading from "../Loading/Loading";
import Error from "../Error/Error";
import TopCpmment from "../TopComment/TopCpmment";

const Comments = ({ postId, postUser }) => {
  const { data, isError, error, isLoading } = useQuery({
    queryKey: ["getAllComments", postId],
    queryFn: getAllComments,
  });

  function getAllComments() {
    return axios.get(
      `https://route-posts.routemisr.com/posts/${postId}/comments`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
  }

  if (isError) {
    return <Error errorMessage={error} />;
  }

  return (
    <div className="border-t border-slate-200 bg-[#f7f8fa] px-4 py-4">
      <CommentHeader counts={data?.data.data.comments.length} />
      {isLoading ? (
        <Loading comments={true} />
      ) : (
        <CommentBody data={data} postUser={postUser} />
      )}
      <CreateComment postId={postId} />
    </div>
  );
};

export default Comments;
