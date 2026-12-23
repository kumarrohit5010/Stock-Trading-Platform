import React, { useContext, useEffect } from "react";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";
import UserContext, { UserProvider } from "./UserContext";
import { LOGIN_URL } from "../config";

const AuthenticatedDashboard = () => {
  const { user, isLoadingUser } = useContext(UserContext);

  useEffect(() => {
    if (!isLoadingUser && !user) {
      window.location.replace(LOGIN_URL);
    }
  }, [isLoadingUser, user]);

  if (isLoadingUser || !user) {
    return (
      <p>
        {isLoadingUser ? "Checking your session..." : "Redirecting to login..."}
      </p>
    );
  }

  return (
    <>
      <TopBar />
      <Dashboard />
    </>
  );
};

const Home = () => (
  <UserProvider>
    <AuthenticatedDashboard />
  </UserProvider>
);

export default Home;
