import Link from 'next/link';
import {
  MdAssignmentLate,
  MdAttachMoney,
  MdTimerOff,
  MdScatterPlot,
  MdPersonSearch,
  MdArchitecture,
  MdCalculate,
  MdTimeline,
  MdMonitor,
  MdVerified,
} from 'react-icons/md';

// Helper component for Problem Points
function ProblemPoint({ icon: Icon, title, description }) {
  return (
    <div className="w-64 text-center">
      <Icon size={60} className="text-secondary-500 mx-auto" />
      <h3 className="text-2xl font-semibold text-primary-800 mt-4 mb-2">
        {title}
      </h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

// Helper component for Agent Cards
function AgentCard({ icon: Icon, name, role, description }) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 w-80 h-64 flex flex-col">
      <Icon size={40} className="text-secondary-500" />
      <h4 className="text-xl font-bold text-primary-700 mt-4">{name}</h4>
      <p className="font-semibold text-gray-700 mb-2">{role}</p>
      <p className="text-gray-600 text-sm flex-grow">{description}</p>
    </div>
  );
}

export default function LandingPage() {
  return (
    <>
      {/* 1. Hero Section */}
      <section
        className="h-[70vh] w-full bg-cover bg-center text-white relative"
        style={{ backgroundImage: "url('/hero_background.jpg')" }} // Place in /public folder
      >
        <div className="absolute inset-0 bg-primary-900/70" />
        <div className="container mx-auto h-full flex flex-col items-center justify-center text-center p-6 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight shadow-lg">
            Build Smarter, Faster, and More Profitably.
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mt-4 max-w-3xl shadow-md">
            The All-in-One AI Platform for Small and Medium Construction Firms.
            From Client Intake to Project Completion.
          </p>
          <Link
            href="/signup"
            className="mt-10 bg-secondary-500 text-primary-900 font-bold text-lg px-8 py-3 rounded-lg shadow-xl hover:bg-secondary-400 transition-colors"
          >
            Sign Up Now!
          </Link>
        </div>
      </section>

      {/* 2. Problem Section */}
      <section className="bg-gray-100 py-20 px-6">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-800">
            Stop Juggling. Start Building.
          </h2>
          <div className="flex flex-wrap justify-center gap-10 md:gap-16 mt-12">
            <ProblemPoint
              icon={MdAssignmentLate}
              title="Endless Revisions"
              description="Hours lost clarifying client needs."
            />
            <ProblemPoint
              icon={MdAttachMoney}
              title="Inaccurate Estimates"
              description="Losing money on unexpected costs."
            />
            <ProblemPoint
              icon={MdTimerOff}
              title="Project Delays"
              description="Schedules that don't match reality."
            />
            <ProblemPoint
              icon={MdScatterPlot}
              title="Scattered Information"
              description="Critical data lost in emails and notebooks."
            />
          </div>
        </div>
      </section>

      {/* 3. Solution Section: AI-Powered Team */}
      <section className="bg-white py-20 px-6">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-800">
            Your AI Team, Ready 24/7.
          </h2>
          <div className="flex flex-wrap justify-center gap-6 mt-12">
            <AgentCard
              icon={MdPersonSearch}
              name="Agent/req"
              role="The Intake Specialist"
              description="Captures every client detail perfectly in a single, guided session."
            />
            <AgentCard
              icon={MdArchitecture}
              name="Agent/des"
              role="The Concept Architect"
              description="Instantly generates initial floor plans from client requirements."
            />
            <AgentCard
              icon={MdCalculate}
              name="Agent/est"
              role="The Quantity Surveyor"
              description="Produces rough and refined cost estimates in minutes, not days."
            />
            <AgentCard
              icon={MdTimeline}
              name="Agent/sched"
              role="The Project Planner"
              description="Creates realistic construction timelines automatically."
            />
            <AgentCard
              icon={MdMonitor}
              name="Agent/mon"
              role="The Project Monitor"
              description="Tracks project progress and identifies potential deviations."
            />
            <AgentCard
              icon={MdVerified}
              name="Agent/wrap"
              role="The Completion Verifier"
              description="Ensures all project aspects are completed to standard."
            />
          </div>
        </div>
      </section>

      {/* 4. Benefits Section */}
      <section className="bg-gray-100 py-20 px-6">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-800">
            From Overwhelmed to In Control.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12 text-left">
            <div className="p-4">
              <h3 className="text-2xl font-semibold text-primary-700 mb-2">Win More Bids</h3>
              <p className="text-gray-600">Produce professional estimates and plans faster than your competition.</p>
            </div>
            <div className="p-4">
              <h3 className="text-2xl font-semibold text-primary-700 mb-2">Eliminate Errors</h3>
              <p className="text-gray-600">Ensure perfect alignment between client requirements, design, and budget.</p>
            </div>
            <div className="p-4">
              <h3 className="text-2xl font-semibold text-primary-700 mb-2">Increase Profitability</h3>
              <p className="text-gray-600">Prevent costly mistakes and schedule overruns with AI-driven planning.</p>
            </div>
            <div className="p-4">
              <h3 className="text-2xl font-semibold text-primary-700 mb-2">Delight Your Clients</h3>
              <p className="text-gray-600">Offer a modern, transparent, and professional client experience.</p>
            </div>
          </div>
          <div className="mt-12 px-6">
            <img
              src="/before_after_workflow.jpg" // Place in /public folder
              alt="ArTol.AI Workflow"
              className="rounded-lg shadow-xl mx-auto"
            />
          </div>
        </div>
      </section>

      {/* 5. Final Call to Action */}
      <section className="bg-primary-600 text-white py-20 px-6 text-center">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">
            The Future of Construction is Here. Don't Get Left Behind.
          </h2>
          <p className="text-xl text-white/80 mt-4">
            Ready to take control of your projects? Get started today.
          </p>
          <div className="flex justify-center gap-6 mt-10">
            <Link
              href="/login"
              className="border-2 border-white text-white font-bold text-lg px-8 py-3 rounded-lg hover:bg-white hover:text-primary-600 transition-colors"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="bg-secondary-500 text-primary-900 font-bold text-lg px-8 py-3 rounded-lg shadow-xl hover:bg-secondary-400 transition-colors"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}