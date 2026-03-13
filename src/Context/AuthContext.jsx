import React, { createContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import axios from "axios";
import Loading from "../Components/Loading/Loading";

export const authContext = createContext();
const AuthContextProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [userId, setUserId] = useState(null);
  const [userName, setUserName] = useState(null);

  function setUserToken(tkn) {
    setToken(tkn);
  }
  async function getUserProfile(token) {
    try {
      const { data } = await axios.get(
        "https://route-posts.routemisr.com/users/profile-data",
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      setUserName(data.data.user.name);
    } catch (err) {
      console.error(err);
    }
  }
  useEffect(function () {
    if (localStorage.getItem("token") != null) {
      setToken(localStorage.getItem("token"));
      getUserProfile(localStorage.getItem("token"));
    }
  }, []);
  useEffect(
    function () {
      if (localStorage.getItem("token") != null) {
        const { user } = jwtDecode(localStorage.getItem("token"));
        setUserId(user);
        getUserProfile(localStorage.getItem("token"));
      }
    },
    [token],
  );

  if (!userName) {
    return <Loading contextLoading={true} />;
  }

  return (
    <authContext.Provider
      value={{ token, setUserToken, userId, userName, setUserName, setUserId }}
    >
      {children}
    </authContext.Provider>
  );
};

export default AuthContextProvider;
