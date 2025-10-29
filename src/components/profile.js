import React from 'react';
import { 
  Mail, Phone, Briefcase, GraduationCap, 
   CheckCircle, Star, Github, Linkedin, Download 
} from 'lucide-react';
// إضافة مكتبة الحركة
import { motion } from 'framer-motion';
import Particles from "react-particles";
import { loadFull } from "tsparticles";

// --- بيانات البورتفوليو ---
// ... (البيانات تبقى كما هي) ...
const CV_DOWNLOAD_LINK = "#"; // مثال: "https://drive.google.com/file/d/..."
// ... (باقي البيانات الشخصية والتاريخ الوظيفي... الخ) ...

const personalInfo = {
  name: "Musab Zidan",
  title: "Frontend Developer",
  address: "ALTal – RifDimashq, Syria",
  phone: "+963930316094",
  email: "musabzidan99@gmail.com",
  github: "musabzidan99-hub", // ضع رابط GitHub الخاص بك هنا
  linkedin: "#", // ضع رابط LinkedIn الخاص بك هنا
};

const summary = "I am a passionate and dedicated Front-End React Developer with a strong enthusiasm for learning and staying up-to-date with the latest technologies. My goal is to contribute to innovative projects and continuously enhance my technical skills. I thrive in dynamic environments that encourage problem-solving and teamwork, and I am eager to bring value to your organization with my skills and commitment.";

const workHistory = [
  {
    date: "12/2024 – 10/2025",
    title: "React Frontend Developer",
    company: "Bitknz",
    type: "Full Time",
    location: "Damascus",
    description: [
      "Designed responsive, simple and user friendly UIs.",
      "Built full KYC service and integrated with third party AML service.",
      "Integrated with third-party graphql APIs for user dashboard using NextJs.",
      "Designed and developed admin dashboard with charts and reports.",
      "Integrated with mobile app for tracking user invitations and his circle.",
      "Managed remote changes using Git and GitLab.",
    ],
  },
  {
    date: "03/2024 – 06/2025",
    title: "React Frontend Developer",
    company: "Jade for Transport",
    type: "Remote",
    location: "Remote",
    description: [
      "Designed modern system UIs for Accountant and Driver roles.",
      "Integrated with RESTfull APIs to manage the various operations.",
      "Developed UIs to manage all the financial transactions in the company.",
      "Built reports for tracking assets, payments, receipts and profits.",
      "Export reports in PDF and Excel formats.",
    ],
  },
  {
    date: "04/2024 – 10/2024",
    title: "React Frontend Developer",
    company: "Arc House",
    type: "Remote",
    location: "Remote",
    description: [
      "Enhanced the old user interfaces of the website with tailwind and vite.",
      "Revamped the static website architecture by converting it into a flexible platform powered by a backend database throw call REST APIs to get and set the data of each section in the website.",
      "Delivered admin panel with enabling administrators to modify website information.",
    ],
  },
  {
    date: "08/2023 – 06/2024",
    title: "React Frontend Developer",
    company: "Graduation Project",
    type: "Project",
    location: "Damascus",
    description: [
      "Built user interfaces to view food and exercise plans.",
      "Designed program viewer for each user.",
      "Designed dynamic interfaces to track trainee evaluation.",
      "Integrated with AI model to evaluate the quality of exercises.",
    ],
  },
];

const education = [
  {
    date: "10/2019 – 07/2024",
    degree: "Bachelor of Information Technology: Software Engineering",
    university: "AlSham Private University",
    location: "Damascus",
    details: ["GPA 3.34", "Excellence Rank 86.8 %"],
  },
];

// تم تقسيم المهارات لسهولة العرض
const skills = {
  programming: ["Javascript", "Typescript", "Java", "C++"],
  frameworks: ["React and Next Framework"],
  styling: ["CSS and SASS", "Bootstrap", "Tailwind and MUI"],
  api: ["RESTful and Graphql APIs"],
  general: [
    "JWT Authentication",
    "Design patterns",
    "Strong debugging skills",
  ],
  databases: ["Sql server", "MySql and Mongdb databases"],
  tools: ["Test APIs using Swagger and Postman tools", "Git, Gitlab and Github"],
};

const languages = [
  { lang: "Arabic", level: "Native or Bilingual" },
  { lang: "English", level: "Excellent Working" },
  { lang: "Germany", level: "Beginner" },
];

// --- المكونات (Components) ---

// الهيدر (شريط التنقل)
const Header = () => {
  const navItems = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.header // تحويله إلى motion.header
      // إعدادات الحركة: الظهور من الأعلى
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="bg-gray-900 bg-opacity-80 backdrop-blur-md sticky top-0 z-50 w-full shadow-lg"
    >
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold text-white hover:text-cyan-400 transition-colors">
          {personalInfo.name}
        </a>
        <div className="hidden md:flex space-x-6">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-gray-300 hover:text-cyan-400 transition-colors font-medium"
            >
              {item.name}
            </a>
          ))}
        </div>
        <a 
          href={CV_DOWNLOAD_LINK} 
          target="_blank" 
          rel="noopener noreferrer"
          className="hidden md:flex items-center bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
        >
          <Download size={18} className="mr-2" />
          Download CV
        </a>
        {/* زر القائمة للموبايل (يمكن إضافته لاحقاً) */}
      </nav>
    </motion.header>
  );
};

// القسم الرئيسي (Hero)
const Hero = () => {
  // إعدادات الحركة المتدرجة (Stagger)
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15, // الفاصل الزمني بين كل عنصر
        delayChildren: 0.2,
      }
    }
  };

  // إعدادات حركة كل عنصر (ظهور من الأسفل)
  const fadeInItem = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    // إضافة overflow-hidden لمنع ظهور شريط التمرير أثناء الحركة
    <section id="home" className="pt-24 pb-32 bg-gray-900 text-white overflow-hidden">
      <motion.div // تحويله إلى motion.div
        className="container mx-auto px-6 text-center"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 variants={fadeInItem} className="text-5xl md:text-7xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
          {personalInfo.name}
        </motion.h1>
        <motion.p variants={fadeInItem} className="text-2xl md:text-3xl font-light text-gray-300 mb-8">
          {personalInfo.title}
        </motion.p>
        <motion.div variants={fadeInItem} className="flex justify-center space-x-6 mb-8">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-cyan-400 transition-colors"
            aria-label="GitHub Profile"
          >
            <Github size={32} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-cyan-400 transition-colors"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={32} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-gray-400 hover:text-cyan-400 transition-colors"
            aria-label="Email"
          >
            <Mail size={32} />
          </a>
        </motion.div>
        <motion.a 
          variants={fadeInItem}
          href={CV_DOWNLOAD_LINK} 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors inline-flex items-center"
        >
          <Download size={20} className="mr-2" />
          Download CV
        </motion.a>
      </motion.div>
    </section>
  );
};

// قسم "عني" (About)
const About = () => {
  // إعدادات حركة ظهور الأقسام عند السكرول
  const sectionFadeIn = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeInOut" }
    }
  };

  return (
    <section id="about" className="py-20 bg-gray-800 overflow-hidden">
      <motion.div // إضافة motion.div
        className="container mx-auto px-6 max-w-4xl"
        initial="hidden"
        whileInView="visible" // تشغيل الحركة عند رؤية العنصر
        viewport={{ once: true, amount: 0.3 }} // تشغيل مرة واحدة عند رؤية 30% من العنصر
        variants={sectionFadeIn}
      >
        <h2 className="text-4xl font-bold text-center text-white mb-12">
          About Me
        </h2>
        <p className="text-lg text-gray-300 text-center leading-relaxed">
          {summary}
        </p>
      </motion.div>
    </section>
  );
};

// قسم "الخبرة" (Experience)
const Experience = () => {
  // إعدادات حركة ظهور الأقسام
  const sectionFadeIn = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeInOut" }
    }
  };

  // إعدادات حركة الكروت
  const cardFadeIn = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section id="experience" className="py-20 bg-gray-900 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.h2 // إضافة حركة للعنوان
          className="text-4xl font-bold text-center text-white mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionFadeIn}
        >
          Work Experience
        </motion.h2>
        <div className="relative max-w-5xl mx-auto">
          {/* الخط الزمني */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-cyan-700 hidden md:block" style={{ transform: 'translateX(-50%)' }}></div>
          
          {workHistory.map((job, index) => (
            <motion.div // إضافة motion.div لكل عنصر في الخط الزمني
              key={index} 
              className={`mb-12 flex md:items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} w-full`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={cardFadeIn}
            >
              {/* النقطة على الخط الزمني */}
              <div className="hidden md:flex w-1/2 justify-center">
                 <div className={`absolute ${index % 2 === 0 ? 'left-1/2' : 'left-1/2'} -translate-x-1/2 w-8 h-8 bg-cyan-500 rounded-full border-4 border-gray-900 z-10 flex items-center justify-center`}>
                   <Briefcase size={16} className="text-white" />
                 </div>
              </div>
              
              {/* كرت الوظيفة */}
              <div className="w-full md:w-1/2 bg-gray-800 rounded-xl shadow-2xl p-6 md:p-8 transform transition-transform duration-300 hover:scale-105">
                <p className="text-cyan-400 font-semibold text-sm mb-1">{job.date}</p>
                <h3 className="text-2xl font-bold text-white mb-2">{job.title}</h3>
                <div className="text-gray-400 mb-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  <span>{job.company}</span>
                  <span>&bull;</span>
                  <span>{job.type}</span>
                  <span>&bull;</span>
                  <span>{job.location}</span>
                </div>
                <ul className="space-y-2 list-disc list-inside text-gray-300">
                  {job.description.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// قسم "المهارات" (Skills)
const SkillCard = ({ title, skillsList }) => (
  <motion.div // تحويله إلى motion.div
    className="bg-gray-800 p-6 rounded-xl shadow-lg transform transition-transform duration-300 hover:-translate-y-2"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    variants={{ // إعدادات حركة بسيطة (ظهور من الأسفل)
      hidden: { opacity: 0, y: 50 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
    }}
  >
    <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
    <ul className="space-y-3">
      {skillsList.map((skill, i) => (
        <li key={i} className="flex items-center text-gray-300">
          <CheckCircle size={18} className="text-cyan-400 mr-3 flex-shrink-0" />
          <span>{skill}</span>
        </li>
      ))}
    </ul>
  </motion.div>
);

const Skills = () => {
  // إعدادات حركة ظهور الأقسام
  const sectionFadeIn = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeInOut" }
    }
  };
  
  // إعدادات حركة الكروت
  const cardFadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="skills" className="py-20 bg-gray-800 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.h2 // إضافة حركة للعنوان
          className="text-4xl font-bold text-center text-white mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionFadeIn}
        >
          Technical Skills
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <SkillCard title="Programming & Frameworks" skillsList={[...skills.programming, ...skills.frameworks]} />
          <SkillCard title="Styling & APIs" skillsList={[...skills.styling, ...skills.api]} />
          <SkillCard title="Databases & Tools" skillsList={[...skills.databases, ...skills.tools]} />
          <SkillCard title="General" skillsList={skills.general} />
          
          {/* Languages */}
          <motion.div // إضافة حركة لكرت اللغات
            className="bg-gray-800 p-6 rounded-xl shadow-lg transform transition-transform duration-300 hover:-translate-y-2 md:col-span-2 lg:col-span-1"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={cardFadeUp}
          >
            <h3 className="text-2xl font-bold text-white mb-4">Languages</h3>
            <ul className="space-y-3">
              {languages.map((lang, i) => (
                <li key={i} className="flex items-center justify-between text-gray-300">
                  <span className="flex items-center">
                    <Star size={18} className="text-cyan-400 mr-3 flex-shrink-0" />
                    {lang.lang}
                  </span>
                  <span className="text-gray-400 text-sm">{lang.level}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ... (قسم التعليم Education) ...
const Education = () => {
  // إعدادات حركة ظهور الأقسام
  const sectionFadeIn = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeInOut" }
    }
  };

  // إعدادات حركة الكرت
  const cardFadeIn = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section id="education" className="py-20 bg-gray-900 overflow-hidden">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.h2 // إضافة حركة للعنوان
          className="text-4xl font-bold text-center text-white mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionFadeIn}
        >
          Education
        </motion.h2>
        <motion.div // إضافة حركة لكرت التعليم
          className="bg-gray-800 rounded-xl shadow-2xl p-8 text-center relative overflow-hidden"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={cardFadeIn}
        >
          <div className="absolute -top-8 -left-8 w-24 h-24 text-gray-700 opacity-50">
             <GraduationCap size={96} />
          </div>
          {/* --- إضافة المحتوى الناقص --- */}
          <p className="text-cyan-400 font-semibold text-sm mb-2">{education[0].date}</p>
          <h3 className="text-2xl font-bold text-white mb-2">{education[0].degree}</h3>
          <p className="text-gray-300 text-lg mb-4">{education[0].university}, {education[0].location}</p>
          <div className="flex justify-center gap-6 text-gray-400">
            {education[0].details.map((detail, i) => (
              <span key={i} className="font-medium">{detail}</span>
            ))}
          </div>
          {/* --- نهاية المحتوى المضاف --- */}
        </motion.div>
      </div>
    </section>
  );
};

// ... (قسم التواصل Contact) ...
const Contact = () => {
  // إعدادات حركة ظهور الأقسام
  const sectionFadeIn = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeInOut" }
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-800 overflow-hidden">
      <motion.div // إضافة حركة للقسم
        className="container mx-auto px-6 max-w-4xl text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionFadeIn}
      >
        <h2 className="text-4xl font-bold text-white mb-8">
          Get In Touch
        </h2>
        <p className="text-lg text-gray-300 mb-10">
          I'm currently open to new opportunities. Feel free to contact me via email or phone.
        </p>
        <div className="flex flex-col md:flex-row justify-center items-center gap-8">
          <a
            href={`mailto:${personalInfo.email}`}
            className="flex items-center text-xl text-gray-200 hover:text-cyan-400 transition-colors"
          >
            <Mail size={24} className="mr-3" />
            {personalInfo.email}
          </a>
          <a
            href={`tel:${personalInfo.phone}`}
            className="flex items-center text-xl text-gray-200 hover:text-cyan-400 transition-colors"
          >
            <Phone size={24} className="mr-3" />
            {personalInfo.phone}
          </a>
        </div>
        {/* إضافة الروابط الاجتماعية */}
        <div className="flex justify-center space-x-6 mt-10">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-cyan-400 transition-colors"
            aria-label="GitHub Profile"
          >
            <Github size={28} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-cyan-400 transition-colors"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={28} />
          </a>
        </div>
      </motion.div>
    </section>
  );
};

// الفوتر (Footer)
const Footer = () => {
  return (
    <footer className="py-8 bg-gray-900 text-center">
      <div className="container mx-auto px-6">
        <p className="text-gray-500">
          &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

// --- المكون الرئيسي للتطبيق ---
// Particle Background Component
const ParticleBackground = () => {
  const particlesInit = async (main) => {
    await loadFull(main);
  };

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: {
          enable: true,
          zIndex: -1
        },
        background: {
          color: {
            value: "#111827", // matches bg-gray-900
          },
        },
        particles: {
          number: {
            value: 60,
            density: {
              enable: true,
              value_area: 800
            }
          },
          color: {
            value: "#06b6d4" // matches cyan-500
          },
          shape: {
            type: "circle"
          },
          opacity: {
            value: 0.5,
            random: true
          },
          size: {
            value: 3,
            random: true
          },
          move: {
            enable: true,
            speed: 1,
            direction: "none",
            random: true,
            out_mode: "out"
          },
          links: {
            enable: true,
            distance: 150,
            color: "#06b6d4",
            opacity: 0.2,
            width: 1
          },
        },
        interactivity: {
          events: {
            onhover: {
              enable: true,
              mode: "grab"
            }
          },
          modes: {
            grab: {
              distance: 200,
              links: {
                opacity: 0.4
              }
            }
          }
        }
      }}
    />
  );
};

function Profile() {
  return (
    <div className="font-sans leading-normal tracking-tight relative">
      <ParticleBackground />
      {/* لجعل الخط (Inter) يعمل، يجب إضافته في ملف index.html
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap">
        وتعديل tailwind.config.js لإضافته:
        fontFamily: {
          sans: ['Inter', 'sans-serif'],
        }
        بما أننا في ملف واحد، سنعتمد على الخط الافتراضي للنظام
      */}
      <style>
        {`
          html {
            scroll-behavior: smooth;
          }
          body {
            font-family: 'Inter', sans-serif;
          }
        `}
      </style>
      
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default Profile;



