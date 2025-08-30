
import { setError, setLoading, setStores } from "@/redux/slice/storesSlice";
import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { useDispatch } from "react-redux";

const BASE_URL = "https://api.shopapmall.com/v1/home/stores";

export function useSearchStore() {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();

  const fetchStores = useCallback(async (search: string) => {

    try {
      dispatch(setLoading(true));

      const url = `${BASE_URL}?page=1&per_page=20&mall_listed_only=true&latitude=12.9388787&longitude=77.7412047&radius=10&search_query=${encodeURIComponent(
        search
      )}&sort_by=distance&sort_order=asc`;

      const res = await axios.get(url);
      const stores = Array.isArray(res.data?.stores) ? res.data.stores : [];
      dispatch(setStores(stores));
    } catch (err: any) {
      console.error("Error searching stores:", err.message);
      dispatch(setError("Failed to search stores"));
    }
  }, [dispatch]);

  // ✅ Debounce effect
  useEffect(() => {
    const handler = setTimeout(() => {
      fetchStores(query);
    }, 500); // 0.5s debounce

    return () => clearTimeout(handler);
  }, [query, fetchStores]);

  // Manual search trigger (e.g., when user presses search button)
  const searchStores = useCallback(() => {
    fetchStores(query);
  }, [query, fetchStores]);

  const clearSearch = useCallback(() => {
    setQuery("");
    fetchStores(""); // reset back to all stores
  }, [fetchStores]);

  return { query, setQuery, searchStores, clearSearch };
}

// import { setError, setLoading, setStores } from "@/redux/slice/storesSlice";
// import axios from "axios";
// import { useCallback, useState } from "react";
// import { useDispatch } from "react-redux";

// const BASE_URL = "https://api.shopapmall.com/v1/home/stores";

// export function useSearchStore() {
//   const [query, setQuery] = useState("");
//   const dispatch = useDispatch();

//   const searchStores = useCallback(async () => {
    
//     if (!query.trim()) {
//       // Clear results if input empty
//       dispatch(setStores([]));
//       return;
//     }

//     console.log("Searching stores for:", query);

//     try {
//       dispatch(setLoading(true));

//       const url = `${BASE_URL}?page=1&per_page=20&mall_listed_only=true&latitude=12.9388787&longitude=77.7412047&radius=10&search_query=${encodeURIComponent(
//         query
//       )}&sort_by=distance&sort_order=asc`;
//       console.log('making request', query)
//       const res = await axios.get(url);

//       console.log(res.data)
//       const stores = Array.isArray(res.data?.stores) ? res.data.stores : [];
//       dispatch(setStores(stores));

//     } catch (err: any) {
//       console.error("Error searching stores:", err.message);
//       dispatch(setError("Failed to search stores"));
//     }
//   }, [query, dispatch]);

//   return { query, setQuery, searchStores };
// }
