import { createSlice } from "@reduxjs/toolkit";

interface ToggleSidebarState {
  isMobileMenuOpen: boolean;
}

const initialState: ToggleSidebarState = {
  isMobileMenuOpen: false,
};

const toggleSidebarSlice = createSlice({
  name: "toggleSidebar",
  initialState,
  reducers: {
    toggleMobileMenu: (state) => {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    openMobileMenu: (state) => {
      state.isMobileMenuOpen = true;
    },
    closeMobileMenu: (state) => {
      state.isMobileMenuOpen = false;
    },
  },
});

export const { toggleMobileMenu, openMobileMenu, closeMobileMenu } =
  toggleSidebarSlice.actions;

export default toggleSidebarSlice.reducer;
