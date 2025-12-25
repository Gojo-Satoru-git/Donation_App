import { createSlice } from '@reduxjs/toolkit';

const categorySlice = createSlice({
  name: 'category',
  initialState: {
    categories: [
      { id: 1, category: 'Education' },
      { id: 2, category: 'Environment' },
      { id: 3, category: 'LifeStyle' },
      { id: 4, category: 'Highlight' },
      { id: 5, category: 'Environment' },
      { id: 6, category: 'LifeStyle' },
      { id: 7, category: 'Highlight' },
    ],
    activeTab: { id: 1, category: 'Education' },
  },
  reducers: {
    setActiveTab(state, action) {
      state.activeTab = action.payload;
    },
  },
});

export const { setActiveTab } = categorySlice.actions;
export default categorySlice.reducer;
