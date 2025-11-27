import { create } from 'zustand';

const useOnboardingStore = create((set) => ({
    hasCompletedOnboarding: false,
    completeOnboarding: () => set({ hasCompletedOnboarding: true }),
}));

export default useOnboardingStore;
