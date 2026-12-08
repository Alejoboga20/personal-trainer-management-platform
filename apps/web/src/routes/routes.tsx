import type { RouteObject } from 'react-router';
import { CoachLayout } from '@/layouts/CoachLayout';
import { RootLayout } from '@/layouts/RootLayout';
import { StudentLayout } from '@/layouts/StudentLayout';
import { CoachDashboardPage } from '@/pages/coach/CoachDashboardPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { PlaceholderPage } from '@/pages/PlaceholderPage';
import { StudentTodayPage } from '@/pages/student/StudentTodayPage';

// The internal UI showcase exists only in development builds and is loaded on demand.
const devRoutes: RouteObject[] = import.meta.env.DEV
  ? [
      {
        path: 'dev/ui',
        lazy: async () => ({
          Component: (await import('@/pages/dev/UiShowcasePage')).UiShowcasePage,
        }),
      },
    ]
  : [];

export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      ...devRoutes,
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  {
    // Coach Portal: desktop-first.
    path: 'coach',
    element: <CoachLayout />,
    children: [
      { index: true, element: <CoachDashboardPage /> },
      {
        path: 'students',
        element: (
          <PlaceholderPage
            title="Students"
            description="Your roster, onboarding status and each student's training history."
          />
        ),
      },
      {
        path: 'programs',
        element: (
          <PlaceholderPage
            title="Programs"
            description="Build training programs from templates and assign them to students."
          />
        ),
      },
      {
        path: 'exercises',
        element: (
          <PlaceholderPage
            title="Exercises"
            description="Your exercise library with instructions and demonstration videos."
          />
        ),
      },
      {
        path: 'messages',
        element: (
          <PlaceholderPage
            title="Messages"
            description="Questions and feedback from your students, attached to their workouts."
          />
        ),
      },
    ],
  },
  {
    // Student App: mobile-first.
    path: 'student',
    element: <StudentLayout />,
    children: [
      { index: true, element: <StudentTodayPage /> },
      {
        path: 'history',
        element: (
          <PlaceholderPage
            title="History"
            description="Every session you have logged, with sets, loads and notes."
          />
        ),
      },
      {
        path: 'progress',
        element: (
          <PlaceholderPage
            title="Progress"
            description="Personal records and trends for your main lifts."
          />
        ),
      },
      {
        path: 'profile',
        element: (
          <PlaceholderPage
            title="Profile"
            description="Your details, goals and questionnaire answers."
          />
        ),
      },
    ],
  },
];
