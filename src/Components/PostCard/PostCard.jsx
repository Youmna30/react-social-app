import React, { useContext, useRef, useState } from "react";
import defaultPp from "../../assets/default-profile.png";
import moment from "moment";
import { Link, useNavigate } from "react-router-dom";
import Comments from "../Comments/Comments";
import TopCpmment from "../TopComment/TopCpmment";
import { authContext } from "../../Context/AuthContext";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

const PostCard = ({ post, isSinglePost }) => {
  const {
    body,
    commentsCount,
    createdAt,
    likesCount,
    privacy,
    sharesCount,
    user,
    image,
    id,
    topComment,
    bookmarked,
    likes,
  } = post;
  const { name, photo, username, _id } = user;
  const navigate = useNavigate();
  const [isHidden, setIsHidden] = useState(true);
  const [isEdit, setEdit] = useState(false);
  const [isOpen, setOpen] = useState(false);
  const [isUploaded, setIsUploaded] = useState(false);
  const [isDisabled, setIsDisabled] = useState(true);
  const [imageUploaded, setImageUploaded] = useState("");
  const [clearImage, setClearImage] = useState(false);
  const textInput = useRef(null);
  const imageInput = useRef(null);
  const { userId } = useContext(authContext);
  const query = useQueryClient();

  function handleAllComments() {
    setIsHidden(!isHidden);
  }

  function deletePost() {
    return axios.delete(`https://route-posts.routemisr.com/posts/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
  }
  function savePost() {
    return axios.put(
      `https://route-posts.routemisr.com/posts/${id}/bookmark`,
      {},
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
  }
  function updatePost() {
    return axios.put(
      `https://route-posts.routemisr.com/posts/${id}`,
      getData(),
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
  }

  const { isPending: deleteLoading, mutate: deleteMutatte } = useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      toast.success("Post Deleted Successfully!");
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      query.invalidateQueries({ queryKey: ["getAllFeed"] });
      query.invalidateQueries({ queryKey: ["getSavedPosts"] });
      query.invalidateQueries({ queryKey: ["getMyPosts", userId] });

      if (isSinglePost) {
        navigate("/home/community");
      }
    },
    onError: () => {
      toast.error("Can't delete right now !");
    },
  });
  const { isPending: saveLoading, mutate: saveMutate } = useMutation({
    mutationFn: savePost,
    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      query.invalidateQueries({ queryKey: ["getAllFeed"] });
      query.invalidateQueries({ queryKey: ["getSavedPosts"] });
      query.invalidateQueries({ queryKey: ["getMyPosts", userId] });
    },
    onError: () => {
      toast.error("Can't save right now !");
    },
  });
  const { isPending: updateLoading, mutate: updateMutate } = useMutation({
    mutationFn: updatePost,
    onSuccess: () => {
      toast.success("Post Updated Successfully");
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      query.invalidateQueries({ queryKey: ["getAllFeed"] });
      query.invalidateQueries({ queryKey: ["getSavedPosts"] });
      query.invalidateQueries({ queryKey: ["getMyPosts", userId] });
      787
    },
    onError: () => {
      toast.error("Can't save right now !");
    },
  });

  function getData() {
    console.log("t", textInput.current.value);
    console.log("e", imageInput.current.files[0]);

    const data = new FormData();
    if (textInput.current.value) {
      data.append("body", textInput.current.value);
    }
    if (imageInput.current.files[0]) {
      data.append("image", imageInput.current.files[0]);
    }
    return data;
  }

  function cancelEdit() {
    setEdit(false);
    setIsUploaded(false);
    setClearImage(false);
    setIsDisabled(true);
    imageInput.current.value = "";
  }
  function handleEdit() {
    setEdit(true);
  }
  function handleOpen() {
    setOpen(!isOpen);
  }
  function handleImagePreview(e) {
    setClearImage(true);
    setImageUploaded(URL.createObjectURL(e.target.files[0]));
    setIsUploaded(true);
  }
  function handleClose() {
    setImageUploaded("");
    setIsUploaded(false);
    setClearImage(true);
    imageInput.current.value = "";
  }
  function handleInput(e) {

    if (e.target.value.length == 0 || e.target.value === body) {
      setIsDisabled(true);
    } else {
      setIsDisabled(false);
    }
  }
  return (
    <>
      {isSinglePost ? (
        <button
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50 mb-4 cursor-pointer"
          onClick={() => {
            navigate(-1);
          }}
        >
          <i className="fa-solid fa-arrow-left"></i>
          Back
        </button>
      ) : (
        ""
      )}

      <div className="card shadow-sm bg-white overflow-hidden">
        <div className="card-header pl-4 pr-4 pt-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="avatar">
                <div className="size-11 rounded-full">
                  <img
                    src={photo ? photo : defaultPp}
                    onError={(e) => {
                      e.target.src = defaultPp;
                    }}
                  />
                </div>
              </div>
              <div>
                <a
                  className="truncate text-sm font-bold text-foreground hover:underline"
                  href=""
                >
                  {name}
                </a>
                <div className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
                  <span>{username ? `@${username}` : name}</span>
                  <span>.</span>
                  <Link
                    to={`/posts/${id}`}
                    className='class="rounded px-0.5 py-0.5 text-xs font-semibold text-slate-500 transition cursor-pointer hover:bg-slate-100 hover:text-slate-700 hover:underline'
                  >
                    {moment(createdAt).fromNow(true)}
                  </Link>
                  <span>.</span>
                  <span className="inline-flex items-center gap-1">
                    <i className="fa-solid fa-earth-europe"></i>
                    {privacy}
                  </span>
                </div>
              </div>
            </div>
            <div
              onClick={handleOpen}
              className={`dropdown ${isOpen || saveLoading || deleteLoading ? "dropdown-open" : "dropdown-close"} dropdown-end`}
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
                {userId === _id ? (
                  <>
                    <li className="text-sm font-semibold">
                      <button
                        onClick={handleEdit}
                        className=" text-slate-700 hover:bg-slate-50"
                      >
                        <i className="fa-solid fa-pencil"></i> Edit post
                      </button>
                    </li>
                    <li>
                      <button
                        className="text-sm font-semibold text-rose-600 hover:bg-rose-50"
                        onClick={deleteMutatte}
                      >
                        {deleteLoading ? (
                          <>
                            <i className="fa-solid fa-spinner animate-spin"></i>
                            Deleting
                          </>
                        ) : (
                          <>
                            <i className="fa-regular fa-trash-can"></i> Delete
                            post
                          </>
                        )}
                      </button>
                    </li>
                  </>
                ) : (
                  <li className=" text-sm font-semibold">
                    <button
                      className=" text-slate-700 hover:bg-slate-50"
                      onClick={saveMutate}
                    >
                      {saveLoading ? (
                        <>
                          <i className="fa-solid fa-spinner animate-spin"></i>
                          Saving
                        </>
                      ) : (
                        <>
                          <i className="fa-regular fa-bookmark"></i>
                          {bookmarked ? "Unsave post" : "Save post"}
                        </>
                      )}
                    </button>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
        <div className="card-body p-0 pl-4 pr-4 pb-4 mt-3">
          {isEdit ? (
            <div>
              <textarea
                onInput={handleInput}
                ref={textInput}
                maxLength="5000"
                defaultValue={body}
                className="min-h-27.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-[#1877f2]/20 focus:border-[#1877f2] focus:ring-2"
              ></textarea>
              <div className="flex items-center justify-between ">
                <label
                  htmlFor="editImg"
                  className=" border border-slate-300 flex cursor-pointer items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
                >
                  <i className="fa-regular fa-image text-emerald-600"></i>
                  <span className="hidden sm:inline text-sm">Photo/video</span>
                  <input
                    ref={imageInput}
                    id="editImg"
                    accept="image/*"
                    className="hidden"
                    type="file"
                    onChange={handleImagePreview}
                  ></input>
                </label>
                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={cancelEdit}
                    className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    disabled={(isDisabled && !isUploaded) || updateLoading}
                    onClick={updateMutate}
                    className="rounded-full bg-[#1877f2] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#166fe5] disabled:opacity-60 cursor-pointer"
                  >
                    Save
                  </button>
                </div>
              </div>
              {image && !clearImage && (
                <div className="relative mt-2">
                  <img src={image} alt="post image" className="w-full mt-2" />
                  <div
                    className=" absolute top-2 left-11/12 cursor-pointer"
                    onClick={handleClose}
                  >
                    <i className="fa-regular fa-circle-xmark fa-xl text-white bg-black"></i>
                  </div>
                </div>
              )}
              {isUploaded && (
                <div className="relative mt-2">
                  <img
                    src={imageUploaded}
                    alt="post image"
                    className="w-full"
                  />
                  <div
                    className=" absolute top-2 left-11/12 cursor-pointer"
                    onClick={handleClose}
                  >
                    <i className="fa-regular fa-circle-xmark fa-xl text-white bg-black"></i>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <p>{body}</p>
              {image ? (
                <figure>
                  <img src={image} />
                </figure>
              ) : (
                ""
              )}
            </>
          )}

          {bookmarked && (
            <div className="mt-3 inline-flex items-center self-start gap-1 rounded-full bg-[#e7f3ff] px-2.5 py-1 text-[11px] font-bold text-[#1877f2]">
              <i className="fa-regular fa-bookmark"></i>
              Saved
            </div>
          )}
        </div>

        <div className="card-footer  text-sm text-slate-500 px-4 pb-2 pt-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#1877f2] text-white">
                <i className="fa-regular fa-thumbs-up fa-sm"></i>
              </span>
              <button className="font-semibold transition cursor-pointer">
                {likesCount} likes
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs sm:gap-3 sm:text-sm">
              <div className="inline-flex items-center gap-1">
                <span>
                  <i className="fa-solid fa-retweet fa-xs"></i>
                </span>
                <span>{sharesCount}</span>
                <span>shares</span>
              </div>
              <div className="inline-flex items-center gap-1">
                <span>{commentsCount}</span>
                <span>comments</span>
              </div>
              <Link
                to={`/posts/${id}`}
                className="rounded-md px-2 py-1 text-xs cursor-pointer font-bold text-[#1877f2] hover:bg-[#e7f3ff]"
              >
                View details
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1 p-1">
            <button
              className={`cursor-pointer flex items-center justify-center gap-1.5 rounded-md p-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:text-sm ${likes.includes(userId) ? "bg-[#e7f3ff] text-[#1877f2]" : " text-slate-600 hover:bg-slate-100"}`}
            >
              <i className="fa-regular fa-thumbs-up"></i>
              Like
            </button>
            <button
              onClick={handleAllComments}
              className="cursor-pointer flex items-center justify-center gap-1.5 rounded-md p-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:text-sm text-slate-600 hover:bg-slate-100"
            >
              <i className="fa-regular fa-comment"></i>
              Comment
            </button>
            <button className="cursor-pointer flex items-center justify-center gap-1.5 rounded-md p-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:text-sm text-slate-600 hover:bg-slate-100">
              <i className="fa-solid fa-share-nodes"></i>
              Share
            </button>
          </div>
        </div>
        {isHidden ? (
          <TopCpmment
            comment={topComment}
            handleAllComments={handleAllComments}
          />
        ) : (
          <Comments postId={id} postUser={_id} />
        )}
      </div>
    </>
  );
};

export default PostCard;
