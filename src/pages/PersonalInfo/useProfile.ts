import axios from "axios";
import { useEffect, useState } from "react";
import type User from "../../types/User";

const PROFILE_URL = "https://api.escuelajs.co/api/v1/auth/profile";

export default function useProfile() {
  const [user, setUser] = useState<User | undefined>(undefined);
  useEffect(() => {
    const accessToken = localStorage.getItem("access_token");

    const config = {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    };
    async function fetchProfile() {
      const { data } = await axios.get(PROFILE_URL, config);
      setUser(data);
    }
    fetchProfile();
  }, []);
  return { user };
}
