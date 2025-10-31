import { api } from "@/utils/api";
import { useCallback, useState } from "react";

/**
 * Bendras hook'as CRUD operacijoms su bet kokiu resursu
 * pvz. useApiResource("admin/genres")
 */
export const useApiResource = (resource) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // GET visus
  const getAll = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get(`/${resource}`);
      return res.data?.data || res.data;
    } catch (err) {
      setError(err);
      return [];
    } finally {
      setLoading(false);
    }
  }, [resource]);

  // DELETE vieną
  const remove = useCallback(
    async (id) => {
      try {
        setLoading(true);
        await api.delete(`/${resource}/${id}`);
        return true;
      } catch (err) {
        setError(err);
        return false;
      } finally {
        setLoading(false);
      }
    },
    [resource]
  );

  // CREATE
  const create = useCallback(
    async (payload) => {
      try {
        setLoading(true);
        const res = await api.post(`/${resource}`, payload);
        return res.data;
      } catch (err) {
        setError(err);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [resource]
  );

  // UPDATE
  const update = useCallback(
    async (id, payload) => {
      try {
        setLoading(true);
        const res = await api.put(`/${resource}/${id}`, payload);
        return res.data;
      } catch (err) {
        setError(err);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [resource]
  );

  return { getAll, remove, create, update, loading, error };
};
