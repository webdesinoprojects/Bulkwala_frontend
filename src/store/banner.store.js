import { create } from "zustand";
import {
  uploadBannerService,
  toggleBannerService,
  getActiveBannersService,
  getAllBannersService,
  deleteBannerService,
  updateBannerPrioritiesService,
} from "@/services/banner.service";

// The home page, both banner sliders and the promo section all ask for the
// active banners at the same time; share one request instead of sending four.
let activeBannersRequest = null;

export const useBannerStore = create((set, get) => ({
  banners: [],
  isLoading: false,
  // false until the first active-banners request has finished (ok or not), so
  // sliders can keep their space reserved instead of popping in later.
  bannersLoaded: false,

  fetchactiveBanners: async () => {
    if (activeBannersRequest) return activeBannersRequest;
    set({ isLoading: true });
    activeBannersRequest = (async () => {
      try {
        const data = await getActiveBannersService();
        set({ banners: data, isLoading: false, bannersLoaded: true });
      } catch (err) {
        if (process.env.NODE_ENV === "development") {
          console.error("Failed to fetch banners:", err);
        }
        set({ isLoading: false, bannersLoaded: true });
      } finally {
        activeBannersRequest = null;
      }
    })();
    return activeBannersRequest;
  },

  uploadBanner: async (formData) => {
    set({ isLoading: true });
    try {
      const data = await uploadBannerService(formData);
      // Refresh all banners from backend to ensure correct position
      const allBanners = await getAllBannersService();
      set({ banners: allBanners, isLoading: false });
      return { success: true };
    } catch (err) {
      set({ isLoading: false });
      return { success: false, message: err?.response?.data?.message };
    }
  },

  toggleBanner: async (id) => {
    try {
      const data = await toggleBannerService(id);
      set({
        banners: get().banners.map((b) =>
          b._id === id ? { ...b, isActive: data.isActive } : b
        ),
      });
      return { success: true, data };
    } catch (err) {
      if (process.env.NODE_ENV === "development") {
        console.error("Toggle failed:", err);
      }
      return { success: false };
    }
  },

  fetchBanners: async () => {
    set({ isLoading: true });
    try {
      const data = await getAllBannersService();
      set({ banners: data, isLoading: false });
    } catch (err) {
      if (process.env.NODE_ENV === "development") {
        console.error("Failed to fetch banners:", err);
      }
      set({ isLoading: false });
    }
  },

  deleteBanner: async (id) => {
    try {
      const data = await deleteBannerService(id);
      set({
        banners: get().banners.filter((b) => b._id !== id),
      });
      return { success: true, data };
    } catch (err) {
      if (process.env.NODE_ENV === "development") {
        console.error("Delete failed:", err);
      }
      return { success: false };
    }
  },

  updateBannerPriorities: async (bannerUpdates) => {
    try {
      await updateBannerPrioritiesService(bannerUpdates);
      const updatedBanners = get().banners.map((banner) => {
        const update = bannerUpdates.find((u) => u.id === banner._id);
        return update ? { ...banner, priority: update.priority } : banner;
      });
      set({ banners: updatedBanners });
      return { success: true };
    } catch (err) {
      if (process.env.NODE_ENV === "development") {
        console.error("Priority update failed:", err);
      }
      return { success: false };
    }
  },
}));
