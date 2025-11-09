import Image from 'next/image'; // For optimized images

// Helper: Team Member
function TeamMember({ name, role, bio, imagePath }) {
  return (
    <div className="w-80 text-center">
      <Image
        src={imagePath} // Place in /public/assets/
        alt={name}
        width={200}
        height={200}
        className="rounded-full mx-auto shadow-lg"
      />
      <h3 className="text-2xl font-bold text-primary-800 mt-6">{name}</h3>
      <p className="text-xl font-semibold text-secondary-600">{role}</p>
      <p className="text-gray-600 mt-2">{bio}</p>
    </div>
  );
}

export default function AboutUsPage() {
  return (
    <>
      {/* 1. Hero Section */}
      <section
        className="h-[400px] w-full bg-cover bg-center text-white relative"
        style={{ backgroundImage: "url('/assets/about_us_hero_image.jpg')" }} // Place in /public
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="container mx-auto h-full flex flex-col items-center justify-center text-center p-6 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight shadow-lg max-w-3xl">
            We're Bridging the Gap Between Construction and Technology.
          </h1>
          <p className="text-xl text-white/80 mt-4 max-w-2xl shadow-md">
            ArTol.AI was born from decades of on-the-ground experience and a
            passion for intelligent automation.
          </p>
        </div>
      </section>

      {/* 2. Our Mission */}
      <section className="bg-gray-100 py-20 px-6">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-800">
            Our Mission
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 mt-6">
            To empower small and medium construction firms with the AI tools they
            need to compete, grow, and succeed in a digital-first world.
          </p>
        </div>
      </section>

      {/* 3. Our Story */}
      <section className="bg-white py-20 px-6">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-800 text-center mb-10">
            Our Story
          </h2>
          <div className="text-lg text-gray-700 space-y-6 text-justify">
            <p>
              After more than two decades in the construction industry, our
              founder, Art, knew the daily struggles of small and medium-sized
              firms all too well. He'd seen firsthand how paperwork,
              miscommunication, and inaccurate estimates could turn a dream
              project into a nightmare. He believed there had to be a better way.
            </p>
            <p>
              With the rise of artificial intelligence, Art saw an opportunity.
              He reached out to his longtime friend, Tolitz, an AI enthusiast
              and skilled developer, with a simple question: 'How can we use
              this technology to help companies like mine?'
            </p>
            <p>
              Together, they brainstormed a solution—a system of intelligent
              agents designed to automate the most tedious parts of the
              construction process. They envisioned a world where every small
              firm could have the efficiency and power of a large corporation.
              From that vision, ArTol.AI was born.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Meet the Team */}
      <section className="bg-gray-100 py-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-800 mb-12">
            Meet the Team
          </h2>
          <div className="flex flex-wrap justify-center gap-16">
            <TeamMember
              name="Arthur 'Art' Tomas"
              role="Founder & CEO"
              bio="With over 20 years of hands-on experience in the construction industry, Art is the visionary behind ArTol.AI. He is passionate about leveraging technology to solve real-world problems for builders and contractors."
              imagePath="/assets/about_us_art.jpg" // Place in /public/assets/
            />
            <TeamMember
              name="Angelito 'Tolitz' Crisologo"
              role="Creator & CTO"
              bio="A lifelong technologist and AI developer, Tolitz brings Art's vision to life. He is dedicated to building intuitive, powerful tools that are accessible to everyone, regardless of their technical expertise."
              imagePath="/assets/about_us_tolitz.jpg" // Place in /public/assets/
            />
          </div>
        </div>
      </section>
      
      {/* 5. Contact Section is now the global Footer */}
    </>
  );
}