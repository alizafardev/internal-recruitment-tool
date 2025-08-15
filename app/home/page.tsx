"use client";

import Scheduling from "./Scheduling";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header Section */}
      <header className="p-8 bg-gradient-to-br from-interviewer to-candidate">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">
              Internal Recruitment Tool
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Streamline your interview scheduling process with our
              comprehensive recruitment management system. Schedule interviews,
              manage candidate availability, and coordinate with interviewers
              seamlessly.
            </p>
          </div>
        </div>
      </header>

      {/* Main Content Section */}
      <main className="flex-1 flex flex-col">
        <div className="max-w-7xl mx-auto px-8 py-8 w-full">
          <Scheduling />
        </div>
      </main>
    </div>
  );
}
