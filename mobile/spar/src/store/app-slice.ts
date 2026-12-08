import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type AppState = {
  selectedStoreId: string | null;
};

const initialState: AppState = {
  selectedStoreId: null,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setSelectedStoreId(state, action: PayloadAction<string | null>) {
      state.selectedStoreId = action.payload;
    },
  },
});

export const { setSelectedStoreId } = appSlice.actions;
export const appReducer = appSlice.reducer;
