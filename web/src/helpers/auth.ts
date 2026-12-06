import { store } from "@/store/store";

export const getAccessToken = () => {
  return store.getState().auth.accessToken;
};

export const getUserId = () => {
  return store.getState().auth.user?.id;
};

export const getSelectedStoreId = () => {
  return store.getState().store.selected?.id;
};
