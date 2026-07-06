import { useState, useEffect } from "react";

/**
 * A custom hook to fetch data from an API endpoint.
 * Helps beginners understand how to separate concern, handle loading, and errors.
 */
export const useFetch = (fetchFunction, dependencies = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    
    fetchFunction()
      .then(res => {
        if (isMounted) {
          setData(res.data);
          setError("");
        }
      })
      .catch(err => {
        if (isMounted) {
          setError(err.response?.data?.message || err.message || "Failed to load data.");
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, dependencies);

  return { data, loading, error, setData };
};

export default useFetch;
