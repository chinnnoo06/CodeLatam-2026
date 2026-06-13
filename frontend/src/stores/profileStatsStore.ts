import { ProfileStasts } from '@/schemas/profile/profile.schema'
import { create } from 'zustand'

export type ProfileStatsStore = {
  profileStats: ProfileStasts
  followingMap: Record<string, boolean>

  setProfileStats: (stats: ProfileStasts) => void
  setIsFollowing: (publicId: string, value: boolean) => void
  getIsFollowing: (publicId: string) => boolean | undefined

  updateFollowing: (value: boolean) => void
  updateFollowers: (value: boolean) => void
  updatePublications: (value: boolean) => void
  clearProfileStats: () => void
}

export const useProfileStatsStore = create<ProfileStatsStore>()((set, get) => ({
  profileStats: {
    followersCount: 0,
    followingCount: 0,
    publicationsCount: 0,
  },
  followingMap: {},

  setProfileStats: (stats) =>
    set(() => ({
      profileStats: stats,
    })),

  setIsFollowing: (publicId, value) =>
    set((state) => ({
      followingMap: {
        ...state.followingMap,
        [publicId]: value,
      },
    })),

  getIsFollowing: (publicId) => {
    return get().followingMap[publicId]
  },

  updateFollowers: (value) =>
    set((state) => ({
      profileStats: {
        ...state.profileStats,
        followersCount: value
          ? state.profileStats.followersCount + 1
          : state.profileStats.followersCount - 1,
      },
    })),

  updateFollowing: (value) =>
    set((state) => ({
      profileStats: {
        ...state.profileStats,
        followingCount: value
          ? state.profileStats.followingCount + 1
          : state.profileStats.followingCount - 1,
      },
    })),

  updatePublications: (value) =>
    set((state) => ({
      profileStats: {
        ...state.profileStats,
        publicationsCount: value
          ? state.profileStats.publicationsCount + 1
          : state.profileStats.publicationsCount - 1,
      }
    })),

  clearProfileStats: () =>
    set({
      profileStats: {
        followersCount: 0,
        followingCount: 0,
        publicationsCount: 0,
      },
      followingMap: {},
    }),
}))