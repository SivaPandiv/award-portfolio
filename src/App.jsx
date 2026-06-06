import photo from "./assets/photo.jpg";

function App() {
  return (
    <div className="bg-slate-950 text-white overflow-x-hidden">

      {/* Navbar */}
      <nav className="fixed top-5 left-1/2 -translate-x-1/2 w-[90%] max-w-6xl z-50">
        <div className="backdrop-blur-md bg-white/10 border border-white/10 rounded-full px-8 py-4 flex justify-between items-center">
          <h1 className="font-bold text-2xl text-cyan-400">
            NS
          </h1>

          <span className="text-gray-400 hidden md:block">
            Software Engineer
          </span>
        </div>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div>
            <p className="text-cyan-400 tracking-[8px] mb-4">
              PORTFOLIO
            </p>

            <h1 className="text-6xl md:text-8xl font-bold">
              Nanthidha
            </h1>

            <h1 className="text-6xl md:text-8xl font-bold text-cyan-400">
              Saravanan
            </h1>

            <h2 className="text-2xl md:text-4xl mt-5">
              Software Engineer | Java Developer
            </h2>

            <p className="text-gray-400 mt-6 text-lg max-w-xl">
              Building modern web applications and software solutions
              using Java, Spring Boot, Frontend Technologies and
              Database Systems.
            </p>

            <div className="flex gap-4 mt-8 flex-wrap">
              <button className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-8 py-3 rounded-full">
                View Projects
              </button>

              <button className="border border-gray-600 px-8 py-3 rounded-full hover:border-cyan-400">
                Download Resume
              </button>
            </div>
          </div>

          {/* Right Photo */}
          <div className="flex justify-center">
            <div className="relative">

              <div className="absolute inset-0 bg-cyan-500 blur-[100px] opacity-30 rounded-full"></div>

              <img
                src={photo}
                alt="Nanthidha"
                style={{
                  objectFit: "contain",
                  objectPosition: "center center",
                  backgroundColor: "#fff",
                }}
                className="relative w-64 h-64 md:w-[320px] md:h-[320px] rounded-full border-4 border-cyan-400 shadow-[0_0_60px_rgba(34,211,238,0.5)] p-2"
              />
            </div>
          </div>

        </div>
      </section>
      {/* SKILLS */}
<div className="grid md:grid-cols-4 gap-6">
  {[
    "Java",
    "Python",
    "C",
    "C++",
    "HTML",
    "CSS",
    "JavaScript",
    "Spring Boot",
    "MySQL",
    "VS Code",
    "Eclipse",
    "NetBeans",
    "Linux",
    "Windows"
  ].map((skill) => (
    <div
      key={skill}
      className="bg-white/5 border border-white/10 p-8 rounded-3xl text-center"
    >
      {skill}
    </div>
  ))}
</div>

{/* EXPERIENCE */}
<div className="grid gap-6">

  <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
    <h3 className="text-cyan-400 text-2xl font-bold">
      Software Development Intern
    </h3>
    <p>Aveon Infotech, Coimbatore (3 Months)</p>
  </div>

  <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
    <h3 className="text-cyan-400 text-2xl font-bold">
      Java Developer Intern
    </h3>
    <p>App Innovative Solution, Coimbatore (1 Month)</p>
  </div>

  <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
    <h3 className="text-cyan-400 text-2xl font-bold">
      Web Development Intern
    </h3>
    <p>Thirumoolar IT Software Solution, Chennai (1 Month)</p>
  </div>

  <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
    <h3 className="text-cyan-400 text-2xl font-bold">
      Software Development Intern
    </h3>
    <p>Amizlth Techno Solution, Madurai (15 Days)</p>
  </div>

</div>

{/* EDUCATION */}
<section className="py-32 px-6">
  <div className="max-w-5xl mx-auto text-center">
    <h2 className="text-5xl font-bold mb-10">
      Education
    </h2>

    <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
      <h3 className="text-2xl font-bold text-cyan-400">
        B.E Computer Science and Engineering
      </h3>

      <p>Nadar Saraswathi College of Engineering & Technology</p>
      <p>CGPA : 8.07</p>
    </div>
  </div>
</section>

{/* ACHIEVEMENTS */}
<section className="py-32 px-6">
  <div className="max-w-5xl mx-auto text-center">

    <h2 className="text-5xl font-bold mb-10">
      Achievements
    </h2>

    <div className="space-y-6">

      <div className="bg-white/5 p-8 rounded-3xl">
        🏆 Dr. Kalam Young Achiever Award (2024)
      </div>

      <div className="bg-white/5 p-8 rounded-3xl">
        🥉 3rd Place - Naan Mudhalvan Hackathon (2025)
      </div>

    </div>

  </div>
</section>

{/* CONTACT */}
<section className="py-32 px-6">
  <div className="max-w-4xl mx-auto text-center">

    <h2 className="text-5xl font-bold mb-8">
      Contact
    </h2>

    <p className="text-xl text-gray-400">
      📧 nnanthidhasaravanan@gmail.com
    </p>

    <p className="text-xl text-gray-400 mt-4">
      📱 +91 8015869545
    </p>

    <p className="text-xl text-gray-400 mt-4">
      📍 Coimbatore, Tamil Nadu
    </p>

    <p className="text-xl text-cyan-400 mt-4">
      LinkedIn Profile
    </p>

  </div>
</section>

      {/* ABOUT */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto text-center">

          <p className="text-cyan-400 tracking-[6px] mb-4">
            ABOUT ME
          </p>

          <h2 className="text-5xl font-bold mb-8">
            Passionate Software Developer
          </h2>

          <p className="text-xl text-gray-400 leading-10">
            I specialize in Java, Spring Boot, React and modern web
            technologies. My goal is to create scalable applications
            that solve real-world problems and deliver exceptional
            user experiences.
          </p>

        </div>
      </section>

      {/* SKILLS */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-5xl font-bold text-center mb-16">
            Skills
          </h2>

          <div className="grid md:grid-cols-4 gap-6">

            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl text-center">
              Java
            </div>

            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl text-center">
              Spring Boot
            </div>

            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl text-center">
              React JS
            </div>

            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl text-center">
              MySQL
            </div>

          </div>

        </div>
      </section>

      {/* PROJECTS */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-5xl font-bold text-center mb-16">
            Projects
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-4">
                Smart Grievance Redressal System
              </h3>

              <p className="text-gray-400">
                Complaint management system with intelligent tracking.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-4">
                Women Safety Empowerment System
              </h3>

              <p className="text-gray-400">
                Safety-focused platform with emergency support features.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-4">
                Delight Food Website
              </h3>

              <p className="text-gray-400">
                Modern responsive restaurant and food ordering website.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto text-center">

          <h2 className="text-5xl font-bold mb-10">
            Experience
          </h2>

          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
            <h3 className="text-2xl font-bold text-cyan-400">
              Java Developer
            </h3>

            <p className="text-gray-400 mt-4">
              Experience in Java, Spring Boot, Database Management,
              REST APIs and Frontend Development.
            </p>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-5xl font-bold mb-8">
            Contact
          </h2>

          <p className="text-xl text-gray-400">
            📧 nanthidha@example.com
          </p>

          <p className="text-xl text-gray-400 mt-4">
            📱 +91 8015869545
          </p>

        </div>
      </section>

    </div>
  );
}

export default App;