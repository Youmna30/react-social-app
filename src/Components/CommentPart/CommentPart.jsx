import React, { useContext, useRef, useState } from "react";
import defaultPp from "../../assets/default-profile.png";
import moment from "moment";
import { authContext } from "../../Context/AuthContext";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

const CommentPart = ({ comment, postUser }) => {
  const {
    image,
    commentCreator,
    content,
    likes,
    repliesCount,
    createdAt,
    post,
    _id,
  } = comment;
  const { userId } = useContext(authContext);
  const { _id: commentUser } = commentCreator;
  const query = useQueryClient();
  const [isOpen, setOpen] = useState(false);
  const [isEdit, setEdit] = useState(false);
  const [isDisabled, setIsDisabled] = useState(true);
  const textInput = useRef(null);

  function handleInput(e) {
    if (e.target.value.length == 0 || e.target.value === content) {
      setIsDisabled(true);
    } else {
      setIsDisabled(false);
    }
  }
  function cancelEdit() {
    setEdit(false);
    setIsDisabled(true);
  }
  function getData() {
    const data = new FormData();
    if (textInput.current.value) {
      data.append("content", textInput.current.value);
    }
    return data;
  }
  function deleteComment() {
    return axios.delete(
      `https://route-posts.routemisr.com/posts/${post}/comments/${_id}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
  }
  function updateComment() {
    return axios.put(
      `https://route-posts.routemisr.com/posts/${post}/comments/${_id}`,
      getData(),
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
  }

  const { isPending: deleteLoadingComment, mutate: deleteCommentMutate } =
    useMutation({
      mutationFn: deleteComment,
      onSuccess: () => {
        query.invalidateQueries(["getAllComments", post]);
        toast.success("Comment Deleted Successfully!");
      },
      onError: () => {
        toast.error("Something went wrong, Comment can't be deleted right now");
      },
    });
  const { isPending: updateLoadingComment, mutate: updateMutateComment } =
    useMutation({
      mutationFn: updateComment,
      onSuccess: () => {
        query.invalidateQueries(["getAllComments", post]);
        toast.success("Comment Updated Successfully!");
        setEdit(false);
        setIsDisabled(true);
      },
      onError: () => {
        toast.error("Something went wrong, Comment can't be updated right now");
      },
    });
  function handleOpen() {
    setOpen(!isOpen);
  }
  function handleCommentEdit() {
    setEdit(true);
  }
  return (
    <div className="flex items-start gap-2">
      <img
        src={commentCreator.photo ? commentCreator.photo : defaultPp}
        alt="Profile Picture"
        className="size-8 rounded-full object-cover"
      />
      <div className="flex flex-col items-start justify-between gap-2 flex-1">
        <div className="rounded-2xl bg-[#f0f2f5] px-3 py-2">
          <p className="text-xs font-bold text-slate-900">
            {commentCreator.name}
          </p>
          <p className="text-xs text-slate-500">
            {commentCreator.username
              ? `@${commentCreator.username}`
              : commentCreator.name}
            . {moment(createdAt).fromNow(true)}
          </p>
          {isEdit ? (
            <div className="flex items-center gap-2 mt-2">
              <input
                ref={textInput}
                onInput={handleInput}
                type="text"
                className="w-full rounded-full border border-slate-300 bg-white px-3 py-1.5 text-sm"
                placeholder="Type here"
                defaultValue={content}
              />
              <button
                disabled={isDisabled || updateLoadingComment}
                onClick={updateMutateComment}
                className="rounded-full bg-[#1877f2] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#166fe5] disabled:opacity-60 cursor-pointer"
              >
                Save
              </button>
              <button
                onClick={cancelEdit}
                className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          ) : (
            <>
              <p className="mt-1 whitespace-pre-wrap text-sm text-slate-800">
                {content}
              </p>

              {image && (
                <img
                  alt="Comment"
                  className="mt-2 max-h-52 w-full rounded-lg object-cover"
                  src={image}
                ></img>
              )}
            </>
          )}
        </div>
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold text-slate-400">
              {moment(createdAt).fromNow(true)}
            </span>
            <button className="text-xs font-semibold hover:underline disabled:opacity-60 text-slate-500">
              Like({likes.length})
            </button>
            <button className="text-xs font-semibold transition hover:underline disabled:opacity-60 text-slate-500 hover:text-[#1877f2]">
              Reply({repliesCount})
            </button>
          </div>
          {(commentUser === userId || postUser === userId) && (
            <div
              onClick={handleOpen}
              className={`dropdown ${isOpen || deleteLoadingComment ? "dropdown-open" : "dropdown-close"}  dropdown-end`}
            >
              <div
                tabIndex={0}
                role="button"
                className="relative rounded-full p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <i className="fa-solid fa-ellipsis"></i>
              </div>
              <ul
                tabIndex="-1"
                className="dropdown-content menu rounded-box w-44 z-1  p-2 rounded-xl border border-slate-200 bg-white shadow-lg"
              >
                {commentUser === userId ? (
                  <>
                    <li className="text-sm font-semibold">
                      <button
                        onClick={handleCommentEdit}
                        className=" text-slate-700 hover:bg-slate-50"
                      >
                        <i className="fa-solid fa-pencil"></i> Edit
                      </button>
                    </li>
                    <li>
                      <button
                        className="text-sm font-semibold text-rose-600 hover:bg-rose-50"
                        onClick={deleteCommentMutate}
                      >
                        {deleteLoadingComment ? (
                          <>
                            <i className="fa-solid fa-spinner animate-spin"></i>
                            Deleting
                          </>
                        ) : (
                          <>
                            <i className="fa-regular fa-trash-can"></i> Delete
                          </>
                        )}
                      </button>
                    </li>
                  </>
                ) : (
                  postUser === userId && (
                    <li>
                      <button
                        className="text-sm font-semibold text-rose-600 hover:bg-rose-50"
                        onClick={deleteCommentMutate}
                      >
                        {deleteLoadingComment ? (
                          <>
                            <i className="fa-solid fa-spinner animate-spin"></i>
                            Deleting
                          </>
                        ) : (
                          <>
                            <i className="fa-regular fa-trash-can"></i> Delete
                          </>
                        )}
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommentPart;
