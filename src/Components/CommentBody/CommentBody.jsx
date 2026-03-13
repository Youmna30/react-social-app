import React from "react";
import CommentPart from "../CommentPart/CommentPart";

const CommentBody = ({ data, postUser }) => {
  const comments = data?.data.data.comments;

  return (
    <>
      {comments.length == 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-4 py-8 text-center">
          <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#eef3ff] text-[#1877f2]">
            <i className="fa-regular fa-comment fa-lg"></i>
          </div>
          <p className="text-lg font-extrabold text-slate-800">
            No comments yet
          </p>
          <p className="mt-1 text-sm font-medium text-slate-500">
            Be the first to comment.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {comments.map((comment) => {
            return (
              <CommentPart
                key={comment._id}
                comment={comment}
                postUser={postUser}
              />
            );
          })}
        </div>
      )}
    </>
  );
};

export default CommentBody;
