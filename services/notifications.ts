// Basic notifications helper (stub)
// In a real app, use expo-notifications to request permissions and schedule notifications

export const Notifications = {
  async requestPermissions() {
    // return await Notifications.requestPermissionsAsync();
    return { status: 'granted' } as const;
  },
  async scheduleHomeworkReminder(_: { id: string; title: string; dueDateIso: string }) {
    // schedule push/local notification
    return { scheduled: true } as const;
  },
};
