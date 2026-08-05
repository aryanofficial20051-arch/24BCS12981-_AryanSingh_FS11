import { useContext } from "react";
import UserContext from "../context/UserContext";
function useUser() {
  const user = useContext(UserContext);

  if (!user) {
    throw new Error("useUser must be used inside a UserContext.Provider");
  }

  return user;
}

export default useUser;
