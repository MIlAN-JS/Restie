import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  createMenuItem,
  deleteMenuItem,
  getMenuItemById,
  getMenuItems,
  getMenuQrCode,
  updateMenuItem,
} from "../services/menu.service";
import {
  addItem,
  clearError,
  removeItem,
  setError,
  setItems,
  setLoading,
  setQrCode,
  setSelectedItem,
  updateItem,
} from "../menuSlice";

const useMenu = () => {
  const dispatch = useDispatch();
  const { items, selectedItem, qrCode, menuUrl, isLoading, error } =
    useSelector((state) => state.menu);

  const run = useCallback(
    async (task) => {
      dispatch(setLoading(true));
      try {
        return await task();
      } catch (err) {
        dispatch(setError(err.message));
        throw err;
      } finally {
        dispatch(setLoading(false));
      }
    },
    [dispatch]
  );

  const fetchMenuItems = useCallback(
    (filters) =>
      run(async () => {
        const data = await getMenuItems(filters);
        dispatch(setItems(data));
        return data;
      }),
    [run, dispatch]
  );

  const fetchMenuItem = useCallback(
    (id) =>
      run(async () => {
        const item = await getMenuItemById(id);
        dispatch(setSelectedItem(item));
        return item;
      }),
    [run, dispatch]
  );

  const addMenuItem = useCallback(
    (payload) =>
      run(async () => {
        const data = await createMenuItem(payload);
        dispatch(addItem(data.item));
        dispatch(setQrCode({ qrCode: data.qrCode, menuUrl: data.menuUrl }));
        return data.item;
      }),
    [run, dispatch]
  );

  const editMenuItem = useCallback(
    (id, updates) =>
      run(async () => {
        const item = await updateMenuItem(id, updates);
        dispatch(updateItem(item));
        return item;
      }),
    [run, dispatch]
  );

  const removeMenuItem = useCallback(
    (id) =>
      run(async () => {
        await deleteMenuItem(id);
        dispatch(removeItem(id));
      }),
    [run, dispatch]
  );

  const fetchQrCode = useCallback(
    () =>
      run(async () => {
        const data = await getMenuQrCode();
        dispatch(setQrCode(data));
        return data;
      }),
    [run, dispatch]
  );

  const resetError = useCallback(() => dispatch(clearError()), [dispatch]);

  return {
    items,
    selectedItem,
    qrCode,
    menuUrl,
    isLoading,
    error,
    fetchMenuItems,
    fetchMenuItem,
    addMenuItem,
    editMenuItem,
    removeMenuItem,
    fetchQrCode,
    resetError,
  };
};

export default useMenu;
