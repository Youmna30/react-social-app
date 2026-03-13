import React, { useContext, useRef, useState } from "react";
import defaultPp from "../../assets/default-profile.png";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { authContext } from "../../Context/AuthContext";
import toast from "react-hot-toast";

const CreateComment = ({ postId }) => {
  const [isDisabled, setIsDisabled] = useState(true);
  const [isUploaded, setIsUploaded] = useState(false);
  const [imageUploaded, setImageUploaded] = useState("");
  const textInput = useRef(null);
  const imageInput = useRef(null);
  const { userName } = useContext(authContext);

  const query = useQueryClient();
  function getData() {
    const data = new FormData();
    if (textInput.current.value) {
      data.append("content", textInput.current.value);
    }
    if (imageInput.current.files[0]) {
      data.append("image", imageInput.current.files[0]);
    }
    return data;
  }
  function handleInput(e) {
    if (e.target.value.length == 0) {
      setIsDisabled(true);
    } else {
      setIsDisabled(false);
    }
  }
  function handleImagePreview(e) {
    setImageUploaded(URL.createObjectURL(e.target.files[0]));
    setIsUploaded(true);
  }
  function handleClose() {
    setImageUploaded("");
    setIsUploaded(false);
    imageInput.current.value = "";
  }
  function clear() {
    setImageUploaded("");
    setIsUploaded(false);
    setIsDisabled(true);
    imageInput.current.value = "";
    textInput.current.value = "";
  }
  function createComment() {
    return axios.post(
      `https://route-posts.routemisr.com/posts/${postId}/comments`,
      getData(),
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
  }
  const { data, isPending, mutate } = useMutation({
    mutationFn: createComment,
    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["getAllComments", postId] });
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      clear();
    },
    onError: () => {
      toast.error("Something went wrong..");
    },
  });
  return (
    <>
      <div className="flex items-start gap-2 mt-3">
        <img
          src={defaultPp}
          alt="Profile Picture"
          className="size-9 rounded-full object-cover"
        />
        <div className="w-full rounded-2xl border border-slate-200 bg-[#f0f2f5] px-2.5 py-1.5 focus-within:border-[#c7dafc] focus-within:bg-white">
          <textarea
            ref={textInput}
            placeholder={`Comments as ${userName || ""}`}
            rows="1"
            className='class="max-h-[140px] min-h-10 w-full resize-none bg-transparent px-2 py-1.5 text-sm leading-5 outline-none placeholder:text-slate-500"'
            onInput={handleInput}
          ></textarea>
          <div className="mt-1 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <label
                className="inline-flex cursor-pointer items-center justify-center rounded-full p-2 text-slate-500 transition hover:bg-slate-200 hover:text-emerald-600"
                htmlFor="commentImage"
              >
                <i className="fa-regular fa-image"></i>
                <input
                  ref={imageInput}
                  id="commentImage"
                  accept="image/*"
                  className="hidden"
                  type="file"
                  onChange={handleImagePreview}
                ></input>
              </label>
              <button className="inline-flex items-center justify-center rounded-full p-2 text-slate-500 transition hover:bg-slate-200 hover:text-amber-500">
                <i className="fa-regular fa-face-smile"></i>
              </button>
            </div>
            <button
              onClick={mutate}
              disabled={(isDisabled && !isUploaded) || isPending}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1877f2] text-white shadow-sm transition hover:bg-[#166fe5] disabled:cursor-not-allowed disabled:bg-[#9ec5ff] disabled:opacity-100 cursor-pointer"
            >
              {isPending ? (
                <i className="fa-solid fa-circle-notch animate-spin"></i>
              ) : (
                <i className="fa-regular fa-paper-plane"></i>
              )}
            </button>
          </div>
        </div>
      </div>
      {isUploaded && (
        <div className="relative mt-2 ml-10 w-44">
          <img
            src={imageUploaded}
            alt="post image"
            className="w-full rounded-lg object-cover"
          />
          <div
            className=" absolute top-2 left-9/12 cursor-pointer"
            onClick={handleClose}
          >
            <i className="fa-regular fa-circle-xmark fa-xl text-white bg-black"></i>
          </div>
        </div>
      )}
    </>
  );
};

export default CreateComment;
