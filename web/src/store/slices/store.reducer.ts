import type { Store } from "@/types/store.dto";
import { createSlice } from "@reduxjs/toolkit";
import { persistReducer, type PersistConfig } from "redux-persist";
import storage from "redux-persist/lib/storage";

interface StoreState {
  stores: Store[];
  selected: Store | null;
}

const initialState: StoreState = {
  stores: [],
  selected: null,
};

export const storeSlice = createSlice({
  name: "store",
  initialState,
  reducers: {
    setStores: (state, action) => {
      state.stores = action.payload;
    },
    setSelectedStore: (state, action) => {
      state.selected = action.payload;
    },
    clearStore: (state) => {
      state.stores = [];
      state.selected = null;
    },
  },
});

const persistStoresConfig: PersistConfig<StoreState> = {
  key: "store",
  //@ts-ignore
  storage: storage.default,
};

export const persitedStoreReducer = persistReducer(
  persistStoresConfig,
  storeSlice.reducer,
);

export const { setStores, setSelectedStore, clearStore } = storeSlice.actions;
