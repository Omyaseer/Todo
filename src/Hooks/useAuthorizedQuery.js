import { useContext } from "react";
import { TContext } from "../context/Store";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";

export const useAuthorizedQuery = (queryKey, endpoint) => {
  const { base_url, token } = useContext(TContext);

  const query = useQuery({
    queryKey: queryKey,
    queryFn: async () => {
      const { data } = await axios.get(base_url + endpoint, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return data;
    },
  });

  const duplicated = (data) => {
    const seen = {};
    const duplicates = [];
    for (let i = 0; i < data?.length; i++) {
      if (seen[data[i].documentId]) {
        duplicates.push(data[i]);
      } else {
        seen[data[i].documentId] = true;
      }
    }
    return duplicates;
  };

  return {
    duplicated,
    query,
  };
};
