import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import Loading from "../Loading/Loading";
import Error from "../Error/Error";
import SuggestedFriendsXl from "../SuggestedFriendsXl/SuggestedFriendsXl";
import SuggestedFriends from "../SuggestedFriends/SuggestedFriends";

function State({ isError, isLoading, data, error, xlFlag }) {
  if (isLoading) {
    return <Loading posts={true} />;
  }
  if (isError) {
    return <Error errorMessage={error.message} />;
  }
  if (data?.data.data.suggestions?.length > 0) {
    if (xlFlag) {
      return <SuggestedFriendsXl suggestions={data.data.data.suggestions} />;
    } else {
      return <SuggestedFriends suggestions={data.data.data.suggestions} />;
    }
  }
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500 shadow-sm">
      No Suggestion Friends yet
    </div>
  );
}
const SuggestedFriendsService = ({ xlFlag }) => {
  function getSuggestedFriends() {
    return axios.get("https://route-posts.routemisr.com/users/suggestions", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      params: {
        limit: 5,
      },
    });
  }
  const { data, isLoading, isError, error } = useQuery({
    queryFn: getSuggestedFriends,
    queryKey: ["getSuggestionFriends"],
  });

  if (xlFlag) {
  }
  return (
    <State
      isError={isError}
      isLoading={isLoading}
      data={data}
      error={error}
      xlFlag={xlFlag}
    />
  );
};

export default SuggestedFriendsService;
