import React, { Suspense } from "react";
import { createBrowserRouter, redirect } from "react-router-dom";
import { authProvider } from "../utils/auth";
import RootLayout from "../pages/RootLayout";
import ErrorPage from "../pages/ErrorPage";
import Login from "../pages/Login";

// Lazy loading the pages
const Dashboard = React.lazy(() => import("../pages/Dashboard"));
const Profile = React.lazy(() => import("../pages/Profile"));

// Define loader for protected routes
export const protectedLoader = () => {
  if (!authProvider.checkAuth()) {
    return redirect("/login");
  }
  return null;
};

// Define loader for dashboard specific data
export const dashboardLoader = async () => {
  // First check authentication
  const authCheck = protectedLoader();
  if (authCheck) return authCheck;

  // Fake network delay
  await new Promise((resolve) => setTimeout(resolve, 800));
  
  // Return fake data
  return {
    stats: { users: 1128, revenue: 93421, issues: 3 },
    recentUsers: [
      { id: 1, name: "John Doe", role: "Developer", status: "Active" },
      { id: 2, name: "Jane Smith", role: "Designer", status: "Active" },
    ]
  };
};

// Define action for login form
export const loginAction = async ({ request }: { request: Request }) => {
  const formData = await request.formData();
  const username = formData.get("username");
  const password = formData.get("password");

  // Fake API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (username === "admin" && password === "admin") {
    return new Promise((resolve) => {
      authProvider.signin(() => {
        resolve(redirect("/dashboard"));
      });
    });
  }

  return { error: "Invalid username or password. Try admin/admin!" };
};

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
    action: loginAction,
  },
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        loader: () => redirect("/dashboard"),
      },
      {
        path: "dashboard",
        element: (
          <Suspense fallback={<div>Loading Dashboard...</div>}>
            <Dashboard />
          </Suspense>
        ),
        loader: dashboardLoader,
      },
      {
        path: "profile",
        element: (
          <Suspense fallback={<div>Loading Profile...</div>}>
            <Profile />
          </Suspense>
        ),
        loader: protectedLoader,
      },
    ],
  },
]);
