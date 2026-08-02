import { useState, useMemo, useEffect, useRef } from "react";

type Course = {
  id: number;
  image: string;
  category: string;
  title: string;
  instructor: string;
  rating: number;
  students: number;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  price: string;
};

type Instructor = {
  id: number;
  name: string;
  photo: string;
  expertise: string;
  courses: number;
  rating: number;
};

type Testimonial = {
  id: number;
  name: string;
  photo: string;
  course: string;
  review: string;
  rating: number;
};

const coursesData: Course[] = [
  {
    id: 1,
    image: "https://images.pexels.com/photos/34803986/pexels-photo-34803986.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "Web Development",
    title: "Complete Web Development Fundamentals",
    instructor: "Sarah Chen",
    rating: 4.8,
    students: 3421,
    duration: "12 weeks",
    difficulty: "Beginner",
    price: "$89",
  },
  {
    id: 2,
    image: "https://images.pexels.com/photos/574077/pexels-photo-574077.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "Programming",
    title: "JavaScript for Beginners",
    instructor: "Marcus Lee",
    rating: 4.7,
    students: 2890,
    duration: "8 weeks",
    difficulty: "Beginner",
    price: "$69",
  },
  {
    id: 3,
    image: "https://images.pexels.com/photos/34804024/pexels-photo-34804024.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "Programming",
    title: "Introduction to Python Programming",
    instructor: "Priya Nair",
    rating: 4.9,
    students: 5123,
    duration: "10 weeks",
    difficulty: "Beginner",
    price: "$79",
  },
  {
    id: 4,
    image: "https://images.pexels.com/photos/14553704/pexels-photo-14553704.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "UI/UX Design",
    title: "UI/UX Design Essentials",
    instructor: "David Park",
    rating: 4.6,
    students: 1845,
    duration: "9 weeks",
    difficulty: "Intermediate",
    price: "$99",
  },
  {
    id: 5,
    image: "https://images.pexels.com/photos/256502/pexels-photo-256502.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "Data Science",
    title: "Data Analysis with Excel",
    instructor: "Elena Ruiz",
    rating: 4.5,
    students: 2310,
    duration: "6 weeks",
    difficulty: "Beginner",
    price: "$59",
  },
  {
    id: 6,
    image: "https://images.pexels.com/photos/4509131/pexels-photo-4509131.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "Cybersecurity",
    title: "Cybersecurity Fundamentals",
    instructor: "James Okafor",
    rating: 4.8,
    students: 1654,
    duration: "11 weeks",
    difficulty: "Intermediate",
    price: "$109",
  },
  {
    id: 7,
    image: "https://images.pexels.com/photos/10845119/pexels-photo-10845119.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "Digital Marketing",
    title: "Digital Marketing Strategy",
    instructor: "Aisha Khan",
    rating: 4.7,
    students: 2034,
    duration: "8 weeks",
    difficulty: "Intermediate",
    price: "$89",
  },
  {
    id: 8,
    image: "https://images.pexels.com/photos/5242012/pexels-photo-5242012.png?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "Business",
    title: "Business Analytics for Leaders",
    instructor: "Robert Kim",
    rating: 4.6,
    students: 1422,
    duration: "7 weeks",
    difficulty: "Advanced",
    price: "$119",
  },
];

const instructorsData: Instructor[] = [
  {
    id: 1,
    name: "Sarah Chen",
    photo: "https://images.pexels.com/photos/5212321/pexels-photo-5212321.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    expertise: "Web Development",
    courses: 12,
    rating: 4.9,
  },
  {
    id: 2,
    name: "Marcus Lee",
    photo: "https://images.pexels.com/photos/6325958/pexels-photo-6325958.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    expertise: "JavaScript",
    courses: 9,
    rating: 4.8,
  },
  {
    id: 3,
    name: "Priya Nair",
    photo: "https://images.pexels.com/photos/5905752/pexels-photo-5905752.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    expertise: "Python & Data",
    courses: 15,
    rating: 4.9,
  },
  {
    id: 4,
    name: "David Park",
    photo: "https://images.pexels.com/photos/5212361/pexels-photo-5212361.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    expertise: "UI/UX Design",
    courses: 8,
    rating: 4.7,
  },
];

const testimonialsData: Testimonial[] = [
  {
    id: 1,
    name: "Emily Watson",
    photo: "https://images.pexels.com/photos/36608621/pexels-photo-36608621.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    course: "Complete Web Development Fundamentals",
    review: "SkillPath Academy helped me transition into tech. The projects were practical and the instructors were always available.",
    rating: 5,
  },
  {
    id: 2,
    name: "Luis García",
    photo: "https://images.pexels.com/photos/6345279/pexels-photo-6345279.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    course: "Data Analysis with Excel",
    review: "Clear explanations and lifetime access. I still refer back to the materials at work every week.",
    rating: 5,
  },
  {
    id: 3,
    name: "Maya Patel",
    photo: "https://images.pexels.com/photos/3776193/pexels-photo-3776193.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    course: "UI/UX Design Essentials",
    review: "The certificate helped me land interviews. The community and feedback were excellent.",
    rating: 4,
  },
];

const categories = [
  { name: "Web Development", count: 28 },
  { name: "Programming", count: 34 },
  { name: "Data Science", count: 22 },
  { name: "UI/UX Design", count: 18 },
  { name: "Digital Marketing", count: 15 },
  { name: "Business", count: 20 },
  { name: "Cybersecurity", count: 12 },
];

function StarRating({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Rating ${value} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={`h-4 w-4 ${i < Math.round(value) ? "text-amber-500" : "text-slate-300"}`} fill="currentColor" aria-hidden="true">
          <path d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.49L10 14.9l-4.94 2.8.94-5.49-4-3.9 5.53-.8L10 1.5z" />
        </svg>
      ))}
      <span className="ml-1 text-sm text-slate-600">{value.toFixed(1)}</span>
    </div>
  );
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterError, setNewsletterError] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactError, setContactError] = useState("");
  const [contactSuccess, setContactSuccess] = useState(false);

  const coursesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const filteredCourses = useMemo(() => {
    return coursesData.filter((c) => {
      const matchesCategory = activeCategory === "All" || c.category === activeCategory;
      const q = search.trim().toLowerCase();
      const matchesSearch = !q || c.title.toLowerCase().includes(q) || c.instructor.toLowerCase().includes(q) || c.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterError("");
    setNewsletterSuccess(false);
    if (!validateEmail(newsletterEmail)) {
      setNewsletterError("Please enter a valid email address.");
      return;
    }
    setNewsletterSuccess(true);
    setNewsletterEmail("");
  };

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    setContactError("");
    setContactSuccess(false);
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      setContactError("Please fill in all fields.");
      return;
    }
    if (!validateEmail(contactEmail)) {
      setContactError("Please enter a valid email address.");
      return;
    }
    setContactSuccess(true);
    setContactName("");
    setContactEmail("");
    setContactMessage("");
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased">
      <header className="fixed top-0 inset-x-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <button onClick={() => scrollTo("home")} className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded" aria-label="SkillPath Academy home">
              <div className="h-9 w-9 rounded-md bg-slate-900 text-white grid place-items-center">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>
              </div>
              <span className="font-semibold text-lg tracking-tight">SkillPath Academy</span>
            </button>

            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-700">
              {["home","courses","categories","about","contact"].map((id) => (
                <button key={id} onClick={() => scrollTo(id)} className="hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded px-1 capitalize">{id}</button>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <button onClick={() => scrollTo("courses")} className="px-4 py-2 rounded-md border border-slate-300 text-sm font-medium hover:border-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">Sign In</button>
              <button onClick={() => scrollTo("cta")} className="px-4 py-2 rounded-md bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">Get Started</button>
            </div>

            <button className="md:hidden p-2 rounded-md border border-slate-300" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu" aria-expanded={mobileOpen}>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white">
            <div className="px-4 py-3 space-y-1 text-sm font-medium">
              {["home","courses","categories","about","contact"].map((id) => (
                <button key={id} onClick={() => scrollTo(id)} className="block w-full text-left px-3 py-2 rounded hover:bg-slate-50 capitalize">{id}</button>
              ))}
              <div className="pt-2 flex gap-2">
                <button onClick={() => scrollTo("courses")} className="flex-1 px-3 py-2 rounded-md border border-slate-300">Sign In</button>
                <button onClick={() => scrollTo("cta")} className="flex-1 px-3 py-2 rounded-md bg-blue-600 text-white">Get Started</button>
              </div>
            </div>
          </div>
        )}
      </header>

      <main id="home" className="pt-16">
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">Build Practical Skills for Your Future</h1>
              <p className="mt-5 text-lg text-slate-600 max-w-xl">Access industry-focused courses taught by experienced instructors. Learn at your own pace and earn certificates that employers trust.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => scrollTo("courses")} className="px-6 py-3 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">Explore Courses</button>
                <button onClick={() => scrollTo("cta")} className="px-6 py-3 rounded-md border border-slate-300 font-medium hover:border-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">Start Learning</button>
              </div>
              <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
                {[
                  { k: "10,000+", l: "learners" },
                  { k: "150+", l: "courses" },
                  { k: "50+", l: "instructors" },
                ].map((s) => (
                  <div key={s.l}>
                    <div className="text-2xl font-semibold">{s.k}</div>
                    <div className="text-sm text-slate-600">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img src="https://images.pexels.com/photos/5212666/pexels-photo-5212666.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="Students learning online with laptops in a classroom setting" className="w-full rounded-lg border border-slate-200 shadow-sm object-cover" />
            </div>
          </div>
        </section>

        <section id="courses" ref={coursesRef} className="bg-white border-y border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-8">
              <h2 className="text-2xl font-semibold">Find Your Next Course</h2>
              <div className="relative w-full md:w-96">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search courses, instructors..."
                  className="w-full rounded-md border border-slate-300 pl-10 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                  aria-label="Search courses"
                />
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3 mb-10">
              <button onClick={() => setActiveCategory("All")} className={`px-3 py-2 rounded-md border text-sm font-medium ${activeCategory === "All" ? "bg-slate-900 text-white border-slate-900" : "bg-white border-slate-300 hover:border-slate-400"}`}>All</button>
              {categories.map((c) => (
                <button key={c.name} onClick={() => setActiveCategory(c.name)} className={`flex items-center justify-between gap-2 px-3 py-2 rounded-md border text-sm font-medium ${activeCategory === c.name ? "bg-slate-900 text-white border-slate-900" : "bg-white border-slate-300 hover:border-slate-400"}`}>
                  <span>{c.name}</span>
                  <span className={`text-xs ${activeCategory === c.name ? "text-slate-300" : "text-slate-500"}`}>{c.count}</span>
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCourses.map((course) => (
                <article key={course.id} className="group bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:border-slate-300 transition">
                  <img src={course.image} alt={`${course.title} course cover`} className="h-44 w-full object-cover" loading="lazy" />
                  <div className="p-4">
                    <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
                      <span className="inline-flex items-center rounded bg-slate-100 px-2 py-0.5 font-medium">{course.category}</span>
                      <span className={`px-2 py-0.5 rounded border text-[11px] ${course.difficulty === "Beginner" ? "border-emerald-300 text-emerald-700 bg-emerald-50" : course.difficulty === "Intermediate" ? "border-amber-300 text-amber-700 bg-amber-50" : "border-rose-300 text-rose-700 bg-rose-50"}`}>{course.difficulty}</span>
                    </div>
                    <h3 className="font-semibold leading-snug">{course.title}</h3>
                    <p className="text-sm text-slate-600 mt-1">by {course.instructor}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <StarRating value={course.rating} />
                      <div className="text-xs text-slate-500">{course.students.toLocaleString()} students</div>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-sm text-slate-600">
                      <span>{course.duration}</span>
                      <span className="font-semibold text-slate-900">{course.price}</span>
                    </div>
                    <button className="mt-4 w-full py-2 rounded-md bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">View Course</button>
                  </div>
                </article>
              ))}
            </div>
            {filteredCourses.length === 0 && (
              <div className="text-center py-16 text-slate-600">No courses match your filters.</div>
            )}
          </div>
        </section>

        <section id="categories" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl font-semibold mb-8">Browse Categories</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {categories.map((c) => (
              <button key={c.name} onClick={() => { setActiveCategory(c.name); document.getElementById("courses")?.scrollIntoView({ behavior: "smooth" }); }} className="text-left p-4 rounded-lg border border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm transition">
                <div className="font-medium">{c.name}</div>
                <div className="text-sm text-slate-600">{c.count} courses</div>
              </button>
            ))}
          </div>
        </section>

        <section id="about" className="bg-white border-y border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
            <h2 className="text-2xl font-semibold mb-10 text-center">How It Works</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: "Choose a course", desc: "Browse categories and find the right course for your goals.", icon: "M4 6h16M4 12h16M4 18h16" },
                { title: "Learn at your own pace", desc: "Access video lessons, resources and projects anytime.", icon: "M12 6v6l4 2" },
                { title: "Earn a certificate", desc: "Complete assessments and receive a shareable certificate.", icon: "M9 12l2 2 4-4" },
              ].map((s) => (
                <div key={s.title} className="p-6 rounded-lg border border-slate-200 bg-slate-50">
                  <div className="h-10 w-10 rounded-md bg-slate-900 text-white grid place-items-center mb-4">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d={s.icon} strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
                  <p className="text-slate-600 text-sm">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl font-semibold mb-8">Popular Instructors</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {instructorsData.map((inst) => (
              <div key={inst.id} className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm text-center">
                <img src={inst.photo} alt={`${inst.name} profile photo`} className="h-24 w-24 rounded-full mx-auto object-cover border border-slate-200" />
                <h3 className="mt-4 font-semibold">{inst.name}</h3>
                <p className="text-sm text-slate-600">{inst.expertise}</p>
                <div className="mt-3 text-sm text-slate-600">{inst.courses} courses • <StarRating value={inst.rating} /></div>
                <button className="mt-4 w-full py-2 rounded-md border border-slate-300 text-sm font-medium hover:border-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">View Profile</button>
              </div>
            ))}
          </div>
        </section>

        <section id="benefits" className="bg-white border-y border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
            <h2 className="text-2xl font-semibold mb-8">Learning Benefits</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "Practical, project-based courses",
                "Experienced instructors",
                "Flexible learning schedules",
                "Lifetime course access",
                "Downloadable learning resources",
                "Certificates of completion",
              ].map((b) => (
                <div key={b} className="flex gap-3 p-4 rounded-lg border border-slate-200 bg-slate-50">
                  <div className="h-6 w-6 rounded bg-slate-900 text-white grid place-items-center shrink-0 mt-0.5">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7"/></svg>
                  </div>
                  <p className="text-sm">{b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl font-semibold mb-8">Student Testimonials</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonialsData.map((t) => (
              <div key={t.id} className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <img src={t.photo} alt={`${t.name} photo`} className="h-12 w-12 rounded-full object-cover" />
                  <div>
                    <div className="font-medium">{t.name}</div>
                    <div className="text-xs text-slate-600">{t.course}</div>
                  </div>
                </div>
                <div className="mt-4 text-sm text-slate-700">“{t.review}”</div>
                <div className="mt-3"><StarRating value={t.rating} /></div>
              </div>
            ))}
          </div>
        </section>

        <section id="cta" className="bg-slate-900 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h2 className="text-3xl font-bold">Start Building Your Skills Today</h2>
            <p className="mt-4 text-slate-300 max-w-2xl mx-auto">Join thousands of learners advancing their careers with SkillPath Academy. Browse courses and start learning in minutes.</p>
            <button onClick={() => scrollTo("courses")} className="mt-8 px-6 py-3 rounded-md bg-white text-slate-900 font-medium hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">Browse Courses</button>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl font-semibold mb-6">Contact Us</h2>
          <form onSubmit={handleContact} className="max-w-2xl bg-white border border-slate-200 rounded-lg p-6 shadow-sm" noValidate>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium mb-1">Name</label>
                <input id="contact-name" value={contactName} onChange={(e)=>setContactName(e.target.value)} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600" />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium mb-1">Email</label>
                <input id="contact-email" type="email" value={contactEmail} onChange={(e)=>setContactEmail(e.target.value)} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600" />
              </div>
            </div>
            <div className="mt-4">
              <label htmlFor="contact-message" className="block text-sm font-medium mb-1">Message</label>
              <textarea id="contact-message" rows={4} value={contactMessage} onChange={(e)=>setContactMessage(e.target.value)} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600" />
            </div>
            {contactError && <p className="mt-3 text-sm text-rose-600">{contactError}</p>}
            {contactSuccess && <p className="mt-3 text-sm text-emerald-600">Message sent! We'll get back to you soon.</p>}
            <button className="mt-4 px-5 py-2 rounded-md bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">Send Message</button>
          </form>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-5 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2">
                <div className="h-9 w-9 rounded-md bg-slate-900 text-white grid place-items-center">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>
                </div>
                <span className="font-semibold">SkillPath Academy</span>
              </div>
              <p className="mt-3 text-sm text-slate-600 max-w-sm">Professional online courses for career growth. Practical skills, experienced instructors, and certificates you can trust.</p>
              <div className="mt-4 flex gap-3 text-slate-600">
                {["twitter","linkedin","github","youtube"].map((s) => (
                  <a key={s} href="#" aria-label={s} className="hover:text-slate-900">●</a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Courses</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                {categories.slice(0,4).map(c => <li key={c.name}><a href="#" className="hover:text-slate-900">{c.name}</a></li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><a href="#" className="hover:text-slate-900">About</a></li>
                <li><a href="#" className="hover:text-slate-900">Careers</a></li>
                <li><a href="#" className="hover:text-slate-900">Blog</a></li>
                <li><a href="#" className="hover:text-slate-900">Press</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Support</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><a href="#" className="hover:text-slate-900">Help Center</a></li>
                <li><a href="#" className="hover:text-slate-900">Contact</a></li>
                <li><a href="#" className="hover:text-slate-900">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-slate-900">Terms and Conditions</a></li>
              </ul>
              <form onSubmit={handleNewsletter} className="mt-4" noValidate>
                <label htmlFor="newsletter" className="block text-sm font-medium mb-1">Newsletter</label>
                <div className="flex gap-2">
                  <input id="newsletter" type="email" value={newsletterEmail} onChange={(e)=>setNewsletterEmail(e.target.value)} placeholder="you@example.com" className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600" aria-label="Email for newsletter" />
                  <button className="px-3 py-2 rounded-md bg-slate-900 text-white text-sm font-medium hover:bg-slate-800">Join</button>
                </div>
                {newsletterError && <p className="mt-1 text-xs text-rose-600">{newsletterError}</p>}
                {newsletterSuccess && <p className="mt-1 text-xs text-emerald-600">Subscribed successfully.</p>}
              </form>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-slate-200 text-xs text-slate-500 flex flex-col sm:flex-row justify-between gap-2">
            <div>© {new Date().getFullYear()} SkillPath Academy. All rights reserved.</div>
            <div className="flex gap-4">
              <a href="#" className="hover:text-slate-700">Privacy Policy</a>
              <a href="#" className="hover:text-slate-700">Terms and Conditions</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
