"use client";

import { useEffect } from "react";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    console.log("HomeLayout");
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl font-bold">Internal Recruitment Platform</h1>
      <div className="flex flex-col items-center justify-center h-screen">
        {children}
      </div>
    </div>
  );
}
