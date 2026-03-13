import React, { useContext, useRef, useState } from "react";
import defaultPp from "../../assets/default-profile.png";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { authContext } from "../../Context/AuthContext";
import Loading from "../Loading/Loading";

const CreatePost = () => {
  const [icon, setIcon] = useState("fa-earth-europe");
  const [isDisabled, setIsDisabled] = useState(true);
  const [isUploaded, setIsUploaded] = useState(false);
  const [imageUploaded, setImageUploaded] = useState("");
  const textInput = useRef(null);
  const imageInput = useRef(null);
  const query = useQueryClient();
  const { userName } = useContext(authContext);

  function getData() {
    const data = new FormData();
    if (textInput.current.value) {
      data.append("body", textInput.current.value);
    }
    if (imageInput.current.files[0]) {
      data.append("image", imageInput.current.files[0]);
    }
    return data;
  }
  function changeIcon(value) {
    if (value == "followers") {
      setIcon("fa-user-group");
    } else if (value == "onlyme") {
      setIcon("fa-lock");
    } else {
      setIcon("fa-earth-europe");
    }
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
  function createPost() {
    return axios.post("https://route-posts.routemisr.com/posts", getData(), {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
  }
  const { data, isPending, mutate } = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      query.invalidateQueries({ queryKey: ["getAllFeed"] });

      clear();
      toast.success("Post Created Successfully!", {
        position: "top-center",
      });
    },
    onError: () => {
      toast.error("Can't Create Post!", {
        position: "top-center",
      });
    },
  });

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start gap-3 mb-3">
        <div className="size-11 rounded-full">
          <img src={defaultPp} />
        </div>
        <div>
          <h4 className="text-base font-extrabold text-slate-900">
            {userName ? userName : ""}
          </h4>
          <div className="mt-1 flex items-center gap-2 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
            <i className={"fa-solid " + icon}></i>
            <select
              name="status"
              id="status"
              onChange={(e) => {
                changeIcon(e.target.value);
              }}
              className="bg-transparent outline-none"
            >
              <option value="public">Public</option>
              <option value="followers"> Followers </option>
              <option value="onlyme"> Only me </option>
            </select>
          </div>
        </div>
      </div>
      <div>
        <textarea
          ref={textInput}
          onInput={handleInput}
          rows="4"
          placeholder={`What's on your mind, ${userName || ""}?`}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-[17px] leading-relaxed text-slate-800 outline-none transition focus:border-[#1877f2] focus:bg-white"
        ></textarea>
      </div>
      {isUploaded && (
        <div className="relative">
          <img src={imageUploaded} alt="post image" className="w-full" />
          <div
            className=" absolute top-2 left-11/12 cursor-pointer"
            onClick={handleClose}
          >
            <i className="fa-regular fa-circle-xmark fa-xl text-white bg-black"></i>
          </div>
        </div>
      )}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
        <div className="relative flex items-center gap-2">
          <label
            htmlFor="img"
            className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
          >
            <i className="fa-regular fa-image text-emerald-600"></i>
            <span className="hidden sm:inline text-sm">Photo/video</span>
            <input
              ref={imageInput}
              id="img"
              accept="image/*"
              className="hidden"
              type="file"
              onChange={handleImagePreview}
            ></input>
          </label>
          <button className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 cursor-pointer">
            <i className="fa-regular fa-face-smile text-amber-500"></i>
            <span className="hidden sm:inline text-sm">Feeling/activity</span>
          </button>
        </div>
        <button
          onClick={mutate}
          disabled={(isDisabled && !isUploaded) || isPending}
          className="flex items-center gap-2 rounded-lg bg-[#1877f2] px-5 py-2 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#166fe5] disabled:opacity-60 cursor-pointer"
        >
          Post
          <i className="fa-regular fa-paper-plane"></i>
        </button>
      </div>
    </div>
  );
};

export default CreatePost;
