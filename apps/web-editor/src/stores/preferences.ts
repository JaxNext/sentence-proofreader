import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SidebarPosition, WritingContext, Theme, UserPreference } from '@write-right/types';

interface PreferencesState extends UserPreference {
  setSidebarPosition: (position: SidebarPosition) => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setDefaultContext: (context: WritingContext) => void;
  setFeedbackEnabled: (enabled: boolean) => void;
  setSoundEnabled: (enabled: boolean) => void;
  setTheme: (theme: Theme) => void;
  setKeyboardShortcut: (shortcut: string) => void;
}

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      userId: 'default',
      sidebarPosition: 'right',
      sidebarCollapsed: false,
      defaultContext: 'formal',
      feedbackEnabled: true,
      soundEnabled: false,
      theme: 'system',
      keyboardShortcut: 'CmdOrCtrl+Shift+W',
      setSidebarPosition: (position) => set({ sidebarPosition: position }),
      setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
      setDefaultContext: (context) => set({ defaultContext: context }),
      setFeedbackEnabled: (enabled) => set({ feedbackEnabled: enabled }),
      setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),
      setTheme: (theme) => set({ theme }),
      setKeyboardShortcut: (shortcut) => set({ keyboardShortcut: shortcut }),
    }),
    {
      name: 'write-right-preferences',
    }
  )
);