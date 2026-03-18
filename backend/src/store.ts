export type Activity = {
  id: string;
  author: string;
  message: string;
  createdAt: string;
};

const activities: Activity[] = [
  {
    id: "a1",
    author: "System",
    message: "Welcome to the team activity dashboard.",
    createdAt: new Date().toISOString()
  }
];

export function listActivities(): Activity[] {
  return [...activities].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function addActivity(activity: Activity): Activity {
  activities.push(activity);
  return activity;
}
