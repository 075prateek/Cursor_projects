"use client";

import { useRouter } from "next/navigation";
import { useSession, signIn, signOut } from "next-auth/react";
import AppLayout from "./components/AppLayout";

const HomePage = () => {
  const router = useRouter();
  const { data: session, status } = useSession();

  const handleDashboardClick = () => {
    router.push("/dashboards");
  };

  const handleDashboardKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleDashboardClick();
    }
  };

  const handleCardClick = (url) => {
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  const handleCardKeyDown = (event, url) => {
    if ((event.key === "Enter" || event.key === " ") && url) {
      event.preventDefault();
      handleCardClick(url);
    }
  };

  const handleLoginClick = () => {
    signIn("google");
  };

  const handleLoginKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleLoginClick();
    }
  };

  const handleLogoutClick = () => {
    signOut();
  };

  const handleLogoutKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleLogoutClick();
    }
  };

  return (
    <AppLayout>
      <div className="min-h-screen bg-[#fafafa] flex flex-col items-center justify-center p-8">
      <div className="max-w-5xl w-full">
        <div className="flex items-center justify-between mb-16">
          <div className="bg-[#f5f5f5] rounded-lg px-4 py-2 text-sm text-gray-700 font-mono">
            Get started by editing <span className="font-semibold">app/page.js</span>
          </div>
          <div className="flex items-center gap-4">
            {status === "loading" ? (
              <div className="text-sm text-gray-600">Loading...</div>
            ) : session ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  {session.user?.image && (
                    <img
                      src={session.user.image}
                      alt={session.user.name || "User"}
                      className="w-8 h-8 rounded-full"
                    />
                  )}
                  <span className="text-sm text-gray-700">
                    {session.user?.name || session.user?.email}
                  </span>
                </div>
                <button
                  onClick={handleLogoutClick}
                  onKeyDown={handleLogoutKeyDown}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  tabIndex={0}
                  aria-label="Sign out"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={handleLoginClick}
                onKeyDown={handleLoginKeyDown}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                tabIndex={0}
                aria-label="Sign in with Google"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                Sign in with Google
              </button>
            )}
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>By</span>
              <div className="flex items-center gap-1">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 76 65"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-black"
                >
                  <path
                    d="M37.5274 0L75.0548 65H0L37.5274 0Z"
                    fill="currentColor"
                  />
                </svg>
                <span className="font-semibold text-black">Vercel</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center mb-16">
          <h1 className="text-6xl font-bold text-black tracking-tight">
            NEXT.JS
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div
            className="group bg-white border border-gray-200 rounded-lg p-6 hover:border-gray-300 hover:shadow-sm transition-all cursor-pointer"
            tabIndex={0}
            role="link"
            aria-label="View Next.js documentation"
            onClick={() => handleCardClick("https://nextjs.org/docs")}
            onKeyDown={(e) => handleCardKeyDown(e, "https://nextjs.org/docs")}
          >
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-semibold text-black">Docs</h2>
              <span className="text-gray-400 group-hover:text-gray-600 transition-colors">
                →
              </span>
            </div>
            <p className="text-sm text-gray-600">
              Find in-depth information about Next.js features and API.
            </p>
          </div>

          <div
            className="group bg-white border border-gray-200 rounded-lg p-6 hover:border-gray-300 hover:shadow-sm transition-all cursor-pointer"
            tabIndex={0}
            role="link"
            aria-label="Learn Next.js"
            onClick={() => handleCardClick("https://nextjs.org/learn")}
            onKeyDown={(e) => handleCardKeyDown(e, "https://nextjs.org/learn")}
          >
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-semibold text-black">Learn</h2>
              <span className="text-gray-400 group-hover:text-gray-600 transition-colors">
                →
              </span>
            </div>
            <p className="text-sm text-gray-600">
              Learn about Next.js in an interactive course with quizzes!
            </p>
          </div>

          <div
            className="group bg-white border border-gray-200 rounded-lg p-6 hover:border-gray-300 hover:shadow-sm transition-all cursor-pointer"
            tabIndex={0}
            role="link"
            aria-label="Explore Next.js templates"
            onClick={() => handleCardClick("https://vercel.com/templates?framework=next.js")}
            onKeyDown={(e) =>
              handleCardKeyDown(e, "https://vercel.com/templates?framework=next.js")
            }
          >
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-semibold text-black">Templates</h2>
              <span className="text-gray-400 group-hover:text-gray-600 transition-colors">
                →
              </span>
            </div>
            <p className="text-sm text-gray-600">
              Explore starter templates for Next.js.
            </p>
          </div>

          <div
            className="group bg-white border border-gray-200 rounded-lg p-6 hover:border-gray-300 hover:shadow-sm transition-all cursor-pointer"
            tabIndex={0}
            role="link"
            aria-label="Access the dashboard to manage your API keys"
            onClick={handleDashboardClick}
            onKeyDown={handleDashboardKeyDown}
          >
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-semibold text-black">
                Manage API Keys
              </h2>
              <span className="text-gray-400 group-hover:text-gray-600 transition-colors">
                →
              </span>
            </div>
            <p className="text-sm text-gray-600">
              Access the dashboard to manage your API keys.
            </p>
          </div>
        </div>

        <div
          className="group bg-white border border-gray-200 rounded-lg p-6 hover:border-gray-300 hover:shadow-sm transition-all cursor-pointer max-w-md"
          tabIndex={0}
          role="link"
          aria-label="Deploy your Next.js site to Vercel"
          onClick={() =>
            handleCardClick("https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme")
          }
          onKeyDown={(e) =>
            handleCardKeyDown(
              e,
              "https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme"
            )
          }
        >
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-semibold text-black">Deploy</h2>
            <span className="text-gray-400 group-hover:text-gray-600 transition-colors">
              →
            </span>
          </div>
          <p className="text-sm text-gray-600">
            Instantly deploy your Next.js site to a shareable URL with Vercel.
          </p>
        </div>
      </div>
      </div>
    </AppLayout>
  );
};

export default HomePage;

