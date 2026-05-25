import { useState, useEffect, FormEvent } from 'react';
import { 
  BookOpen, Users, Compass, Shield, Award, Calendar, 
  MapPin, Phone, Mail, Clock, ArrowRight, CheckCircle, 
  MessageSquare, Sparkles, Send, UserCheck, ChevronRight, 
  Download, Info, Star, HelpCircle, Utensils, Check, HelpCircle as HelpIcon,
  Layers, School, Laptop, CheckSquare, GraduationCap
} from 'lucide-react';
import { 
  PROGRAMS_DATA, TEAM_DATA, FACILITIES_DATA, 
  BLOG_DATA, FAQS_DATA, MOCK_DASHBOARD, MOCK_LUNCH_MENU,
  SCHOOL_NAME, SCHOOL_ADDRESS, SCHOOL_EMAIL, SCHOOL_PHONE, SCHOOL_HOURS, SCHOOL_WHATSAPP
} from './data/schoolData';
import AIAssistant from './components/AIAssistant';
import { Program, TeamMember, BlogPost, Inquiry } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'about' | 'programs' | 'why' | 'facilities' | 'team' | 'admissions' | 'portal' | 'blog' | 'contact'>('home');
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [selectedBlogPost, setSelectedBlogPost] = useState<BlogPost | null>(null);
  
  // Form States
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  
  // Inquiry form states
  const [parentName, setParentName] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [gradeInterest, setGradeInterest] = useState('Nursery');
  const [inquiryType, setInquiryType] = useState<'general' | 'tour' | 'admission'>('general');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquirySuccess, setInquirySuccess] = useState(false);
  const [submittingInquiry, setSubmittingInquiry] = useState(false);

  // Fee Estimator States
  const [estGrade, setEstGrade] = useState<'nursery' | 'pre-primary' | 'primary'>('nursery');
  const [siblingsCount, setSiblingsCount] = useState<number>(0);
  const [includeMeals, setIncludeMeals] = useState<boolean>(true);

  // Portal Login States
  const [portalLoggedIn, setPortalLoggedIn] = useState(false);
  const [portalUsername, setPortalUsername] = useState('');
  const [portalPassword, setPortalPassword] = useState('');
  const [portalError, setPortalError] = useState('');

  // Blog Category Filter
  const [blogFilter, setBlogFilter] = useState<string>('All');

  // Load submissions from server on mount
  useEffect(() => {
    fetchInquiries();
  }, []);

  const fetchInquiries = async () => {
    try {
      const res = await fetch('/api/inquiries');
      if (res.ok) {
        const data = await res.json();
        setInquiries(data);
      }
    } catch (e) {
      console.error('Error fetching inquiries list', e);
    }
  };

  const submitNewsletter = async (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterEmail })
      });
      if (res.ok) {
        setNewsletterSuccess(true);
        setNewsletterEmail('');
        setTimeout(() => setNewsletterSuccess(false), 5000);
      }
    } catch (e) {
      alert('Network error subscribing to newsletter.');
    }
  };

  const handleInquirySubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!parentName || !parentEmail || !parentPhone) {
      alert('Kindly fill in Name, Email and Phone Number for us to schedule correctly!');
      return;
    }
    setSubmittingInquiry(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          parentName,
          email: parentEmail,
          phone: parentPhone,
          childName,
          childAge,
          gradeInterest,
          message: inquiryMessage,
          type: inquiryType
        })
      });
      if (res.ok) {
        setInquirySuccess(true);
        setParentName('');
        setParentEmail('');
        setParentPhone('');
        setChildName('');
        setChildAge('');
        setInquiryMessage('');
        fetchInquiries();
        setTimeout(() => setInquirySuccess(false), 8000);
      }
    } catch (e) {
      alert('Error sending inquiry. Please try again.');
    } finally {
      setSubmittingInquiry(false);
    }
  };

  const handlePortalLogin = (e: FormEvent) => {
    e.preventDefault();
    if (portalUsername.toLowerCase() === 'derrick' && portalPassword === 'parent2026') {
      setPortalLoggedIn(true);
      setPortalError('');
    } else {
      setPortalError('Incorrect credentials. Please try Username: derrick, Password: parent2026 to see full scores.');
    }
  };

  // Fee Calculations
  const getBaseFeeNumeric = () => {
    if (estGrade === 'nursery') return 950000;
    if (estGrade === 'pre-primary') return 1150000;
    return 1350000;
  };

  const calculateFees = () => {
    const base = getBaseFeeNumeric();
    // 1st child: full base
    // 2nd child: 10% discount on base
    // Third or more: 15% discount on base
    let total = base;
    let breakdown = [`Child 1 (${estGrade.toUpperCase()}): UGX ${base.toLocaleString()}`];

    if (siblingsCount >= 1) {
      const discount2 = base * 0.9;
      total += discount2;
      breakdown.push(`Child 2 (10% Sibling discount): UGX ${discount2.toLocaleString()}`);
    }
    if (siblingsCount >= 2) {
      const discount3 = base * 0.85 * (siblingsCount - 1);
      total += discount3;
      breakdown.push(`${siblingsCount - 1} More Sibling(s) (15% discount each): UGX ${discount3.toLocaleString()}`);
    }

    const regFees = (siblingsCount + 1) * 100000;
    total += regFees;
    breakdown.push(`Registration Fee (UGX 100,000 per child): UGX ${regFees.toLocaleString()}`);

    const appActivityFees = (siblingsCount + 1) * (estGrade === 'nursery' ? 150000 : estGrade === 'pre-primary' ? 180000 : 220000);
    total += appActivityFees;
    breakdown.push(`Activity Fees per term: UGX ${appActivityFees.toLocaleString()}`);

    return { total, breakdown };
  };

  const estimation = calculateFees();

  return (
    <div className="min-h-screen bg-[#F9F9F9] text-gray-800 flex flex-col font-sans selection:bg-[#2C5F8D] selection:text-white">
      {/* Top Notification Strip */}
      <div className="bg-[#2C5F8D] text-white py-2 px-4 text-xs font-medium border-b border-[#1E4264]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-orange-400 animate-pulse"></span>
            <span>Admissions open for Academic Year 2026/2027! Limited slots available for Nursery & P.1.</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline">🕒 Office Hours: {SCHOOL_HOURS}</span>
            <a href={SCHOOL_WHATSAPP} target="_blank" rel="noreferrer" className="bg-[#FF6B35] hover:bg-orange-600 px-3 py-1 rounded-full text-[11px] font-semibold transition-all shadow-inner">
              ⚡ WhatsApp Assistant Support
            </a>
          </div>
        </div>
      </div>

      {/* Main Header / Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 py-4 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo Brand Descriptor */}
          <div 
            onClick={() => setActiveTab('home')} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="bg-[#2C5F8D] text-white p-2.5 rounded-2xl shadow-md group-hover:bg-[#FF6B35] group-hover:scale-105 transition-all duration-300">
              <School className="w-7 h-7" />
            </div>
            <div>
              <span className="block font-display font-bold text-lg md:text-xl tracking-tight text-[#2C5F8D] leading-none">
                MILD CARE
              </span>
              <span className="block text-[10px] md:text-xs tracking-widest text-[#FF6B35] font-semibold uppercase mt-0.5">
                Parents School Munyonyo
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About Us' },
              { id: 'programs', label: 'Our Programs' },
              { id: 'why', label: 'Why Choose Us' },
              { id: 'facilities', label: 'Our Facilities' },
              { id: 'team', label: 'Meet Our Team' },
              { id: 'admissions', label: 'Admissions' },
              { id: 'portal', label: 'Parent Portal' },
              { id: 'blog', label: 'Educative Blog' },
              { id: 'contact', label: 'Contact Us' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`px-3 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  activeTab === tab.id 
                    ? 'bg-[#2C5F8D]/10 text-[#2C5F8D]' 
                    : 'text-slate-600 hover:text-[#2C5F8D] hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Urgent Mobile Action Hub */}
          <div className="flex items-center gap-2">
            <button
              id="cta-admission-nav"
              onClick={() => {
                setActiveTab('admissions');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-[#FF6B35] hover:bg-orange-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all hover:shadow-lg cursor-pointer flex items-center gap-1.5"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Enroll Now</span>
            </button>
          </div>
        </div>

        {/* Responsive Mobile Tab Menu Strip */}
        <div className="mt-3 overflow-x-auto whitespace-nowrap flex lg:hidden gap-1.5 pb-1 border-t border-slate-50 pt-2 px-1 scrollbar-thin">
          {[
            { id: 'home', label: 'Home' },
            { id: 'about', label: 'About' },
            { id: 'programs', label: 'Programs' },
            { id: 'why', label: 'Why Us' },
            { id: 'facilities', label: 'Facilities' },
            { id: 'team', label: 'Our Team' },
            { id: 'admissions', label: 'Admissions' },
            { id: 'portal', label: 'Parent Portal' },
            { id: 'blog', label: 'Blog' },
            { id: 'contact', label: 'Contact' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`inline-block px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer ${
                activeTab === tab.id 
                  ? 'bg-[#2C5F8D] text-white' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Page Layout Wrapper */}
      <main className="flex-grow">
        {/* HOMEPAGE VIEW */}
        {activeTab === 'home' && (
          <div>
            {/* HERO SECTION */}
            <section className="relative bg-gradient-to-br from-slate-900 via-[#1E4264] to-[#2C5F8D] text-white py-16 md:py-24 px-6 overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1510531710906-00e72f85156f?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center blend-overlay opacity-25"></div>
              
              <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7 space-y-6 text-left">
                  <span className="inline-flex items-center gap-2 bg-orange-500/90 text-white font-bold text-[11px] uppercase tracking-wider px-3.5 py-1.5 rounded-full">
                    <Sparkles className="w-3.5 h-3.5 animate-spin" /> Holistic Early Childhood & Primary Education Center
                  </span>
                  
                  <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.1] text-white">
                    Where Young Minds <br />
                    <span className="text-orange-400">Flourish</span> Gracefully
                  </h1>
                  
                  <p className="text-sm sm:text-base md:text-lg text-slate-100 max-w-xl leading-relaxed">
                    Mild Care Parents School Munyonyo offers high-standard national curriculum integrated with practical computer programming, Montessori touch, and deep moral foundation. Safe campus near Speke Resort.
                  </p>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      id="cta-hero-tour"
                      onClick={() => setActiveTab('admissions')}
                      className="bg-[#FF6B35] hover:bg-orange-600 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-lg hover:shadow-orange-500/20 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer flex items-center gap-2"
                    >
                      <span>Schedule a School Tour</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab('programs');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-6 py-3.5 rounded-xl border border-white/20 transition-all cursor-pointer"
                    >
                      View Curriculum
                    </button>
                  </div>

                  {/* Trust indicator strip */}
                  <div className="pt-6 grid grid-cols-3 gap-4 border-t border-white/10 max-w-md">
                    <div>
                      <span className="block text-2xl font-extrabold text-orange-400">1:8</span>
                      <span className="text-[11px] text-slate-300">Nursery Ratio</span>
                    </div>
                    <div>
                      <span className="block text-2xl font-extrabold text-orange-400">100%</span>
                      <span className="text-[11px] text-slate-300">Safe Transportation</span>
                    </div>
                    <div>
                      <span className="block text-2xl font-extrabold text-orange-400">Termly</span>
                      <span className="text-[11px] text-slate-300">Sibling Discounts</span>
                    </div>
                  </div>
                </div>

                {/* Hero Side Visual Container */}
                <div className="lg:col-span-5 relative">
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-orange-400 to-[#2C5F8D] opacity-30 blur-lg animate-pulse"></div>
                  <div className="relative bg-slate-800 rounded-3xl overflow-hidden shadow-2xl border border-white/10 aspect-video lg:aspect-square">
                    <img 
                      src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800" 
                      alt="Children learning happily at Mild Care Parents School" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent p-6 text-left">
                      <div className="flex items-center gap-1 mb-1">
                        <Star className="w-4 h-4 text-orange-400 fill-orange-400" />
                        <Star className="w-4 h-4 text-orange-400 fill-orange-400" />
                        <Star className="w-4 h-4 text-orange-400 fill-orange-400" />
                        <Star className="w-4 h-4 text-orange-400 fill-orange-400" />
                        <Star className="w-4 h-4 text-orange-400 fill-orange-400" />
                      </div>
                      <p className="text-xs text-slate-200 italic">"The play-based coding and rich nutrition programs transformed my daughter's confidence completely!"</p>
                      <p className="text-[11px] text-orange-400 font-bold mt-1">— Mrs. Brenda Nabadda, Munyonyo</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* TRUST INDICATORS STATS ROW */}
            <section className="bg-white py-8 border-b border-slate-100">
              <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
                <div className="border-r border-slate-100 last:border-0 p-4">
                  <Award className="w-8 h-8 text-[#2C5F8D] mx-auto mb-2" />
                  <p className="text-3xl font-display font-extrabold text-slate-800">12+</p>
                  <p className="text-xs text-slate-500 font-medium">Years of Primary Success</p>
                </div>
                <div className="border-r border-slate-100 last:border-0 p-4">
                  <Users className="w-8 h-8 text-[#FF6B35] mx-auto mb-2" />
                  <p className="text-3xl font-display font-extrabold text-slate-800">400+</p>
                  <p className="text-xs text-slate-500 font-medium">Enrolled Happy Learners</p>
                </div>
                <div className="border-r border-slate-100 last:border-0 p-4">
                  <Shield className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <p className="text-3xl font-display font-extrabold text-slate-800">15+</p>
                  <p className="text-xs text-slate-500 font-medium">Clean Transport Vans</p>
                </div>
                <div className="border-r border-slate-100 last:border-0 p-4">
                  <CheckSquare className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                  <p className="text-3xl font-display font-extrabold text-slate-800">100%</p>
                  <p className="text-xs text-slate-500 font-medium">Nutritious Meal Plans Involved</p>
                </div>
              </div>
            </section>

            {/* UNIQUE VALUE PROPOSITION (PILLARS) */}
            <section className="py-16 md:py-20 px-6 max-w-7xl mx-auto text-center space-y-12">
              <div className="space-y-4 max-w-3xl mx-auto">
                <span className="text-[#FF6B35] text-xs font-bold tracking-widest uppercase">The Mild Care Difference</span>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-800">Why Families Trust Mild Care School</h2>
                <div className="w-16 h-1 bg-[#2C5F8D] mx-auto rounded-full"></div>
                <p className="text-slate-600 text-sm sm:text-base">
                  We create a loving, standard environment near Ggaba-Munyonyo Road, structured to give parents peace of mind and inspire children to discover their core potential.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
                {[
                  {
                    icon: <Award className="w-6 h-6 text-white" />,
                    bg: "bg-[#2C5F8D]",
                    title: "Holistic Development",
                    desc: "We balance academic worksheets with character discipline, gymnastics, swimming, public debating, and creative craft classes to nurture rounded minds."
                  },
                  {
                    icon: <Users className="w-6 h-6 text-white" />,
                    bg: "bg-[#FF6B35]",
                    title: "Expert Mentoring Team",
                    desc: "Our educators hold specialized degrees from top Ugandan & international bodies, undergoing continuous training in positive behavior coaching."
                  },
                  {
                    icon: <Laptop className="w-6 h-6 text-white" />,
                    bg: "bg-teal-600",
                    title: "Advanced Digital Tech",
                    desc: "Children from Grade 1 start logic coding, physical Scratch interfaces, touch typing, and safe tech safety awareness within our custom IT lab."
                  },
                  {
                    icon: <CheckSquare className="w-6 h-6 text-white" />,
                    bg: "bg-green-600",
                    title: "High Nutrition Focus",
                    desc: "Three delicious multi-course hot meals daily, zero artificial enhancers. Pure local matooke, vitamin organic fruits, and milk porridge."
                  }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg border border-slate-100 hover:-translate-y-1 transition-all duration-300">
                    <div className={`${item.bg} w-12 h-12 rounded-xl flex items-center justify-center mb-4 shadow-md`}>
                      {item.icon}
                    </div>
                    <h3 className="font-display font-semibold text-base text-slate-800 mb-2">{item.title}</h3>
                    <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* PROGRAMS SNAPSHOT SECTION */}
            <section className="bg-slate-100/80 py-16 px-6">
              <div className="max-w-7xl mx-auto space-y-12">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                  <div>
                    <span className="text-[#2C5F8D] text-xs font-bold tracking-wider uppercase">Enriched Curriculum Pathways</span>
                    <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-800 mt-1">Our Structured Programs</h2>
                  </div>
                  <button 
                    onClick={() => {
                      setActiveTab('programs');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }} 
                    className="text-xs font-bold text-[#FF6B35] hover:text-[#2C5F8D] transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    View Class Schedules & Fees <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {PROGRAMS_DATA.map((prog) => (
                    <div key={prog.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200/60 flex flex-col justify-between group hover:shadow-xl transition-all duration-300">
                      <div>
                        <div className="relative h-48 bg-slate-200 overflow-hidden">
                          <img src={prog.image} alt={prog.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] font-bold text-[#2C5F8D] rounded-full">
                            {prog.ageRange}
                          </div>
                        </div>
                        <div className="p-6 space-y-3">
                          <h3 className="font-display font-bold text-lg text-slate-800">{prog.name}</h3>
                          <p className="text-xs text-slate-500 line-clamp-3">{prog.overview}</p>
                          <div className="space-y-1 pt-2">
                            <p className="text-xs font-semibold text-slate-700 flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                              Ratio: <span className="text-[#FF6B35]">{prog.teacherRatio}</span>
                            </p>
                            <p className="text-xs font-semibold text-slate-700 flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                              Termly: <span className="text-[#2C5F8D]">{prog.fees.tuitionPerTerm}</span>
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="p-6 pt-0">
                        <button
                          onClick={() => {
                            setSelectedProgram(prog);
                          }}
                          className="w-full bg-[#2C5F8D]/5 hover:bg-[#2C5F8D] text-[#2C5F8D] hover:text-white font-bold text-xs py-2.5 rounded-xl transition-all cursor-pointer text-center"
                        >
                          View Highlights
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* QUICK TOUR SCHEDULE EMBED INSIDE HOMEPAGE */}
            <section className="py-16 md:py-20 px-6 max-w-7xl mx-auto">
              <div className="bg-gradient-to-br from-[#2C5F8D] to-[#1E4264] rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
                <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-orange-400/10 blur-2xl"></div>
                <div className="absolute -left-16 -bottom-16 w-64 h-64 rounded-full bg-teal-400/10 blur-2xl"></div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 text-left">
                  <div className="lg:col-span-6 space-y-6 text-white">
                    <span className="text-orange-400 text-xs font-bold tracking-widest uppercase">Simple 1-Minute Booking</span>
                    <h2 className="text-3xl md:text-4xl font-display font-bold leading-tight">Ready for Excellence? Schedule a School Tour Today!</h2>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      We offer tours every week. Walk through our modern coding classrooms, splash in the security-guarded swimming zone, and watch lessons firsthand near Speke Resort Munyonyo.
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-orange-400" />
                        <span className="text-xs sm:text-sm text-slate-100">Speak directly to Director Florence</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-orange-400" />
                        <span className="text-xs sm:text-sm text-slate-100">Get physical copies of the school Handbook</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-orange-400" />
                        <span className="text-xs sm:text-sm text-slate-100">Explore sibling and transport fee options</span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl">
                      <h3 className="font-display font-semibold text-[#2C5F8D] text-lg mb-4">Book Your Visit Online</h3>
                      {inquirySuccess ? (
                        <div className="bg-green-50 text-green-700 p-6 rounded-2xl space-y-3 text-center">
                          <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
                          <h4 className="font-bold">Tour Request Received Successfully!</h4>
                          <p className="text-xs">We have locked in your details. One of our registrars will reach out on your mobile within 24 hours to confirm.</p>
                        </div>
                      ) : (
                        <form onSubmit={handleInquirySubmit} className="space-y-3">
                          <input 
                            type="text" 
                            required 
                            placeholder="Your Full Name" 
                            value={parentName}
                            onChange={(e) => setParentName(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 px-4 py-2 text-xs rounded-xl focus:outline-none focus:border-[#2C5F8D]" 
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <input 
                              type="email" 
                              required 
                              placeholder="Email Address" 
                              value={parentEmail}
                              onChange={(e) => setParentEmail(e.target.value)}
                              className="w-full bg-slate-50 border border-slate-200 px-4 py-2 text-xs rounded-xl focus:outline-none focus:border-[#2C5F8D]" 
                            />
                            <input 
                              type="text" 
                              required 
                              placeholder="WhatsApp / Phone" 
                              value={parentPhone}
                              onChange={(e) => setParentPhone(e.target.value)}
                              className="w-full bg-slate-50 border border-slate-200 px-4 py-2 text-xs rounded-xl focus:outline-none focus:border-[#2C5F8D]" 
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <input 
                              type="text" 
                              placeholder="Child's Age (e.g. P1 / 3yo)" 
                              value={childAge}
                              onChange={(e) => setChildAge(e.target.value)}
                              className="w-full bg-slate-50 border border-slate-200 px-4 py-2 text-xs rounded-xl focus:outline-none focus:border-[#2C5F8D]" 
                            />
                            <select 
                              value={gradeInterest} 
                              onChange={(e) => setGradeInterest(e.target.value)}
                              className="w-full bg-slate-50 border border-slate-200 px-4 py-2 text-xs rounded-xl focus:outline-none focus:border-[#2C5F8D]"
                            >
                              <option value="Nursery">Nursery Section (Age 2-3)</option>
                              <option value="Pre-Primary">Pre-Primary (Age 4-5)</option>
                              <option value="Primary Grade">Primary Sec (Grades 1-6)</option>
                            </select>
                          </div>
                          <textarea 
                            rows={2}
                            placeholder="Tell us any special details or requested tour date..."
                            value={inquiryMessage}
                            onChange={(e) => setInquiryMessage(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 px-4 py-2 text-xs rounded-xl focus:outline-none focus:border-[#2C5F8D]"
                          />
                          <button
                            type="submit"
                            disabled={submittingInquiry}
                            className="w-full bg-[#FF6B35] hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition-all cursor-pointer text-xs"
                          >
                            {submittingInquiry ? "Registering Request..." : "Yes, Book My Free School Tour"}
                          </button>
                        </form>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* TESTIMONIAL CAROUSEL */}
            <section className="bg-white py-16 px-6">
              <div className="max-w-7xl mx-auto space-y-12 text-center">
                <div className="space-y-2">
                  <span className="text-[#FF6B35] text-xs font-bold tracking-widest uppercase">Verified Parental Feedback</span>
                  <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-800">What Our Parents Say</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                  {[
                    {
                      quote: "Finding a nursery that handles potty training, strict nutrition and reading phonics with this much gentleness near Munyonyo has been a blessing. Derrick can spell three-syllable items with ease!",
                      parent: "Hon. Sarah Kemigisha",
                      role: "Mother of Derrick (P.1)",
                      rating: 5
                    },
                    {
                      quote: "The low student ratios mean my timid boy received customized attention. He now loves the computer code lab and dives in swimming tournaments with great joy. Highly recommended!",
                      parent: "Mr. Arthur Kagabo",
                      role: "Father of Arthur Jr. (Pre-Primary)",
                      rating: 5
                    },
                    {
                      quote: "My favorite is the nutrition. No chemical flavor concentrates in the food. The kids eat purely healthy morning fruit baskets and delicious local hot meals. The bus transportation too is prompt and secure.",
                      parent: "Dr. Evelyn Nakate",
                      role: "Mother of Clara (Nursery)",
                      rating: 5
                    }
                  ].map((test, idx) => (
                    <div key={idx} className="bg-slate-50 border border-slate-100 rounded-3xl p-6 space-y-4">
                      <div className="flex gap-1">
                        {[...Array(test.rating)].map((_, i) => <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />)}
                      </div>
                      <p className="text-slate-600 text-xs italic leading-relaxed">"{test.quote}"</p>
                      <div className="flex items-center gap-3 pt-2">
                        <div className="h-10 w-10 rounded-full bg-[#2C5F8D] text-white flex items-center justify-center font-bold text-xs">
                          {test.parent[0] + test.parent.split(' ')[1]?.[0]}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-800">{test.parent}</p>
                          <p className="text-[10px] text-slate-500">{test.role}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ABOUT US PAGE */}
        {activeTab === 'about' && (
          <div className="max-w-6xl mx-auto py-16 px-6 space-y-16 text-left">
            {/* Header Banner */}
            <div className="space-y-4 text-center">
              <span className="text-[#2C5F8D] text-xs font-bold uppercase tracking-wider">Rooted in Excellence & Values</span>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-800">Our Story & Educational Philosophy</h1>
              <div className="w-16 h-1 bg-[#FF6B35] mx-auto rounded"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <h3 className="text-xl font-semibold text-[#2C5F8D]">Founded to provide custom individual learner care</h3>
                <p className="text-slate-600 text-sm leading-relaxed text-slate-700">
                  Established with a profound vision, Mild Care Parents School Munyonyo has grown into a prestigious institution near Lake Victoria, Munyonyo Kampala. Our focus remains centered on providing high-quality, safe, and academically comprehensive nurseries and primary grades.
                </p>
                <p className="text-slate-600 text-sm leading-relaxed text-slate-700">
                  We blend standard national curriculums with positive child-led exploratory methods. By emphasizing low teacher-student ratios (1:8 in Nursery), child nutrition, physical swimming capability, and early technology (STEM) literacy, we nurture kids into moral, confident future captains of industries.
                </p>
                <blockquote className="border-l-4 border-orange-500 pl-4 py-1 italic text-slate-600 text-xs">
                  "Our goal is not dry academic worksheets, but bringing out the innate creative logic within each Ugandan child." <span className="block font-bold text-[11px] text-[#2C5F8D] not-italic mt-1">— Dr. Florence Namubiru, PhD</span>
                </blockquote>
              </div>
              <div className="lg:col-span-5">
                <div className="rounded-3xl overflow-hidden shadow-lg aspect-video lg:aspect-square bg-slate-200">
                  <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=600" alt="Children learning reading skills" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            {/* Mission & Vision Bento */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
              <div className="bg-gradient-to-br from-[#2C5F8D]/5 to-[#2C5F8D]/10 rounded-3xl p-8 space-y-4 border border-[#2C5F8D]/10">
                <div className="bg-[#2C5F8D] text-white w-10 h-10 rounded-xl flex items-center justify-center font-bold">M</div>
                <h3 className="font-display font-bold text-lg text-[#2C5F8D]">Our Core Mission</h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  To provide a safe, high-standard early childhood and primary care ecosystem that inspires children to explore and learn ethically, using advanced pedagogy, rich nutritional guidelines, and localized moral guidelines.
                </p>
              </div>

              <div className="bg-gradient-to-br from-orange-50/70 to-[#FF6B35]/10 rounded-3xl p-8 space-y-4 border border-orange-100">
                <div className="bg-[#FF6B35] text-white w-10 h-10 rounded-xl flex items-center justify-center font-bold">V</div>
                <h3 className="font-display font-bold text-lg text-[#FF6B35]">Our Vision</h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  To be Kampala's model educational hub, recognized for incubating tech-literate, emotionally deep, physically capable, and highly moral future leaders from age 2 to puberty.
                </p>
              </div>
            </div>

            {/* Core Values */}
            <div className="space-y-8 text-center pt-8">
              <h3 className="text-xl font-display font-bold text-slate-800">Our Pillar Foundation Values</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
                {[
                  { title: "Empathetic Individual Care", desc: "Every toddler has an unique behavioral rhythm monitored termly." },
                  { title: "Academic Rigor", desc: "Excellent mathematical, phonic reading, and science foundation." },
                  { title: "Ethical Leadership", desc: "Respect for family, country customs, honesty, and peers helper habits." },
                  { title: "Future Tech Ready", desc: "Weekly computers, logic coding, and modern STEM loops." }
                ].map((val, idx) => (
                  <div key={idx} className="bg-white border border-slate-200/60 rounded-2xl p-5 space-y-2 hover:shadow-md transition-all">
                    <span className="text-xs font-bold text-purple-600 uppercase">Pillar {idx + 1}</span>
                    <h4 className="font-semibold text-slate-800 text-xs sm:text-sm">{val.title}</h4>
                    <p className="text-slate-500 text-[11px] leading-relaxed">{val.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* History Milestone Timeline */}
            <div className="bg-slate-50 rounded-3xl p-8 space-y-6">
              <h3 className="text-xl font-display font-bold text-slate-800 text-center">Our Evolution Journey</h3>
              <div className="space-y-6 md:space-y-0 md:grid md:grid-cols-4 md:gap-4 relative pt-4">
                {[
                  { year: "2014", title: "Humbler Beginnings", desc: "Started as a small nursery nursery center with 12 kids." },
                  { year: "2018", title: "Campus Upgrade", desc: "Relocated near Ggaba-Munyonyo main road with advanced playground." },
                  { year: "2021", title: "Primary Launch", desc: "Added grade 1 through 6 following stellar PLE approvals." },
                  { year: "2026", title: "STEM & Aquatic Pool", desc: "Equipped a modern computer hub & shallow swimming zone." }
                ].map((hist, idx) => (
                  <div key={idx} className="bg-white p-5 rounded-2xl relative shadow-sm border border-slate-100">
                    <div className="bg-[#2C5F8D] text-white font-bold text-xs px-3 py-1 rounded-full w-fit mb-2">
                      {hist.year}
                    </div>
                    <h4 className="font-semibold text-slate-800 text-xs sm:text-sm">{hist.title}</h4>
                    <p className="text-slate-500 text-[11px] mt-1">{hist.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* OUR PROGRAMS PAGE */}
        {activeTab === 'programs' && (
          <div className="max-w-6xl mx-auto py-16 px-6 space-y-16 text-left">
            <div className="space-y-4 text-center">
              <span className="text-[#FF6B35] text-xs font-bold tracking-wider uppercase font-semibold">Tailored Age-Grade Pathways</span>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-800">Our Enriched Curriculum Breakdown</h1>
              <div className="w-16 h-1 bg-[#2C5F8D] mx-auto rounded"></div>
              <p className="text-slate-600 max-w-xl mx-auto text-xs sm:text-sm">
                We design environments adjusted for key mental phases. Click into any program highlight button or view detailed schedules and term costs transparently.
              </p>
            </div>

            {/* Programs Iteration with fees structured cleanly */}
            <div className="space-y-12">
              {PROGRAMS_DATA.map((prog, idx) => (
                <div 
                  key={prog.id} 
                  className={`bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/60 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                    idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  <div className="lg:col-span-5 h-64 lg:h-80 rounded-2xl overflow-hidden bg-slate-100">
                    <img src={prog.image} alt={prog.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <div>
                        <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-800">{prog.name}</h2>
                        <span className="inline-block bg-[#2C5F8D]/10 text-[#2C5F8D] font-bold text-[10px] px-2.5 py-1 rounded mt-1">
                          Target Loop: {prog.ageRange}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="block text-xs text-slate-400">Termly Tuition</span>
                        <span className="text-[#FF6B35] font-extrabold text-sm sm:text-base">{prog.fees.tuitionPerTerm}</span>
                      </div>
                    </div>

                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{prog.overview}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
                      <div className="space-y-2">
                        <p className="font-semibold text-slate-800 flex items-center gap-1.5"><Layers className="w-4 h-4 text-[#2C5F8D]" /> Learning Spheres:</p>
                        <ul className="space-y-1 list-none text-slate-500 pl-1.5">
                          {prog.curriculumHighlights.map((hl, hIdx) => (
                            <li key={hIdx} className="flex gap-1 items-start">
                              <span className="text-[#FF6B35] font-bold mt-0.5">•</span>
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <p className="font-semibold text-slate-800 flex items-center gap-1.5"><Clock className="w-4 h-4 text-orange-500" /> Morning Schedule Sample:</p>
                        <ul className="space-y-1 text-slate-500 pl-1.5">
                          {prog.scheduleSnapshot.slice(0, 3).map((snap, sIdx) => (
                            <li key={sIdx} className="flex gap-1">
                              <span className="text-slate-400 mt-0.5">▪</span>
                              <span>{snap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2.5 pt-4">
                      <button 
                        onClick={() => {
                          setActiveTab('admissions');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="bg-[#2C5F8D] hover:bg-[#1E4264] text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-colors cursor-pointer"
                      >
                        Enroll child in {prog.name.split(' ')[0]}
                      </button>
                      <button 
                        onClick={() => setSelectedProgram(prog)}
                        className="border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold text-xs px-5 py-2.5 rounded-xl transition-colors cursor-pointer"
                      >
                        Detailed Booklet
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* general programs info table */}
            <div className="bg-slate-50 border border-slate-200/50 rounded-3xl p-6 sm:p-8 space-y-4">
              <h3 className="font-display font-semibold text-[#2C5F8D] text-lg text-center">Class Operations & Staff Guidelines</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center text-xs">
                <div className="bg-white p-4 rounded-2xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 block uppercase">Class sizes</span>
                  <span className="text-lg font-bold text-slate-800">Max 24 Students</span>
                  <p className="text-slate-500 text-[10px] mt-1">Ensuring optimal attention blocks</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 block uppercase">Transport Zone</span>
                  <span className="text-lg font-bold text-slate-800">Kampala South Districts</span>
                  <p className="text-slate-500 text-[10px] mt-1">Secure shuttle pickup with assistant caretakers</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 block uppercase">Sibling Discounts</span>
                  <span className="text-lg font-bold text-slate-800">10% - 15% Off</span>
                  <p className="text-slate-500 text-[10px] mt-1">Supporting active community growth</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* WHY CHOOSE US PAGE */}
        {activeTab === 'why' && (
          <div className="max-w-6xl mx-auto py-16 px-6 space-y-16 text-left">
            <div className="text-center space-y-4">
              <span className="text-[#FF6B35] text-xs font-bold uppercase tracking-wider">Unmatched Educational Benchmarks</span>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-800">Mild Care Advantage Matrix</h1>
              <div className="w-16 h-1 bg-[#2C5F8D] mx-auto rounded"></div>
              <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto">
                Discover the difference in micro-operations, teacher commitment, and customized children environment safety.
              </p>
            </div>

            {/* Comparison Matrix Table */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="bg-[#2C5F8D] text-white p-6">
                <h3 className="font-display font-semibold text-base sm:text-lg">Mild Care vs Typical Standard Pre-schools</h3>
                <p className="text-xs text-blue-100">Direct comparison across essential educational safety markers.</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 uppercase border-b border-slate-100 text-[10px]">
                      <th className="p-4 font-semibold">Care / safety Marker</th>
                      <th className="p-4 font-semibold text-[#2C5F8D]">Mild Care Parents School</th>
                      <th className="p-4 font-semibold">Typical Kampala Schools</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {[
                      { marker: "Nursery Teacher-Student Ratio", mc: "1:8 (Low ratio for active physical care)", typical: "1:25 or more (High crowding risks)" },
                      { marker: "Nutrition Guidelines", mc: "Included in tuition. Thick organic milk porridge, morning fruit bowls, high-grade organic heavy lunch. Zero MSG.", typical: "Paid extra. Static carbohydrate foods, pre-filtered processed flour porridge." },
                      { marker: "Early Tech / STEM Hub", mc: "Yes. Integrated visual logic coding in Scratch from Grade 1.", typical: "No. Computers only available in secondary grades or ignored." },
                      { marker: "Sibling Tuition Rebates", mc: "10% off for 2nd child, 15% off for active 3rd and subsequent siblings.", typical: "Usually full uniform costs and basic flat fee structures." },
                      { marker: "Transportation Assist", mc: "Strictly supervised vans with dedicated background-checked drivers and care attendants.", typical: "Rented crowded community minibuses with no child assist." },
                      { marker: "Campus Hygiene & Soft Trims", mc: "Soft padded nursery fields, hourly sterilized play tools.", typical: "Hard cement backyards with open public access." }
                    ].map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50/50">
                        <td className="p-4 font-semibold text-slate-800">{row.marker}</td>
                        <td className="p-4 text-[#2C5F8D] font-medium bg-blue-50/30 flex items-center gap-1.5"><Check className="w-4 h-4 text-green-600 shrink-0" /> {row.mc}</td>
                        <td className="p-4 text-slate-500">{row.typical}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Advantages with icons (8 bullets) */}
            <div className="space-y-6">
              <h3 className="font-display font-semibold text-slate-800 text-xl text-center">Eight Core Advantages we strictly enforce</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { title: "Fully Vetted Teachers", desc: "All staff have clear background checks from local security and academic boards." },
                  { title: "No Chemical MSG Meals", desc: "Our chefs prepare child lunches using only fresh Kampala local items." },
                  { title: "Diaper Toilet Assistance", desc: "Our nursery nursery specialists assist children in learning toilet hygiene." },
                  { title: "Google Maps Tracking", desc: "Shuttles operate inside set Geo loops. Safe arrival and departure alerts." },
                  { title: "Shallow Aquatic Pool", desc: "Dedicated safety water coaches for sensory lung expansion." },
                  { title: " Luganda Language Arts", desc: "Encouraging cultural pride, localized Luganda syntax and respect guidelines." },
                  { title: "Interactive Library", desc: "Home to 400+ physical and colorful books." },
                  { title: "Annual Sports Galas", desc: "Inter-house tracks, basic fencing, relay running, and tug-of-war." }
                ].map((adv, idx) => (
                  <div key={idx} className="bg-white border hover:border-orange-200 p-5 rounded-2xl space-y-2 hover:shadow-md transition-all">
                    <div className="bg-orange-100 text-orange-600 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs">
                      {idx + 1}
                    </div>
                    <h4 className="font-semibold text-slate-800 text-xs sm:text-sm">{adv.title}</h4>
                    <p className="text-slate-500 text-[11px] leading-relaxed">{adv.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ Embedded */}
            <div className="bg-slate-50 rounded-3xl p-8 space-y-6">
              <h3 className="text-xl font-display font-semibold text-slate-800 text-center flex items-center justify-center gap-2">
                <HelpCircle className="w-6 h-6 text-[#2C5F8D]" /> Common Parents Concerns Resolved
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                {FAQS_DATA.map((faq, idx) => (
                  <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-100 space-y-2">
                    <p className="font-semibold text-slate-800 text-xs sm:text-sm">❓ {faq.question}</p>
                    <p className="text-slate-500 leading-relaxed text-[11px]">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* OUR FACILITIES PAGE */}
        {activeTab === 'facilities' && (
          <div className="max-w-6xl mx-auto py-16 px-6 space-y-16 text-left">
            <div className="text-center space-y-4">
              <span className="text-[#2C5F8D] text-xs font-bold uppercase tracking-wider">Aesthetic, Padded & Secure Spaces</span>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-800">Our Modern Campus Infrastructure</h1>
              <div className="w-16 h-1 bg-[#FF6B35] mx-auto rounded"></div>
              <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto">
                Explore our custom play facilities near Ggaba-Munyonyo main highway, ensuring physical safety and cognitive enrichment.
              </p>
            </div>

            {/* Category Filter Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {FACILITIES_DATA.map((fac) => (
                <div key={fac.id} className="bg-white rounded-3xl overflow-hidden border border-slate-200/60 shadow-sm group hover:shadow-lg transition-all">
                  <div className="h-52 bg-slate-200 overflow-hidden relative">
                    <img src={fac.image} alt={fac.name} className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" />
                    <span className="absolute top-4 left-4 bg-[#2C5F8D] text-white text-[10px] font-bold px-2.5 py-1 rounded">
                      {fac.category.toUpperCase()}
                    </span>
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="font-display font-bold text-base sm:text-lg text-slate-800">{fac.name}</h3>
                    <p className="text-slate-400 text-[10px] leading-tight flex items-center gap-1">
                      <Info className="w-3.5 h-3.5 text-[#FF6B35]" /> Core Purpose Indicator
                    </p>
                    <p className="text-slate-600 text-xs leading-relaxed">{fac.description}</p>
                    <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                      <span className="text-[10px] uppercase font-bold text-[#2C5F8D] block">Why This Matters:</span>
                      <p className="text-slate-500 text-[11px] leading-snug mt-1">{fac.whyItMatters}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Virtual Campus Walkthrough Description */}
            <div className="bg-gradient-to-br from-[#2C5F8D] to-[#1E4264] text-white rounded-3xl p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="bg-white/15 px-3 py-1 rounded-full text-[10px] tracking-wider uppercase font-semibold">Security first protocols</span>
                <h3 className="font-display font-bold text-xl sm:text-2xl">Vigilant Monitoring & Physical Safety Measures</h3>
                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
                  We guarantee secure gates managed by certified watch officers, high-perimeter walls equipped with video security nodes, sterile dining areas with health-certified chefs, clean soft carpet paddings under play areas, and shallow aquatic pools locked with physical block guards to prevent unsupervised access.
                </p>
              </div>
              <div className="lg:col-span-4 text-center lg:text-right">
                <button
                  onClick={() => {
                    setActiveTab('admissions');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-[#FF6B35] hover:bg-orange-600 text-white font-bold py-3.5 px-6 rounded-xl transition-colors cursor-pointer text-xs"
                >
                  Schedule A Physical Tour
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MEET OUR TEAM PAGE */}
        {activeTab === 'team' && (
          <div className="max-w-6xl mx-auto py-16 px-6 space-y-16 text-left">
            <div className="text-center space-y-4">
              <span className="text-[#2C5F8D] text-xs font-bold uppercase tracking-wider">Passionate, Vetted Instructors</span>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-800">Our Executive Leadership & Teachers</h1>
              <div className="w-16 h-1 bg-[#FF6B35] mx-auto rounded"></div>
              <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto">
                Mild Care educators hold high credentials and are trained to support toilet integration, phonics coaching, and safe computational guidance.
              </p>
            </div>

            {/* Grid of Team Members */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {TEAM_DATA.map((tm) => (
                <div key={tm.id} className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
                  <div>
                    <div className="h-56 bg-slate-100 overflow-hidden relative">
                      <img src={tm.image} alt={tm.name} className="w-full h-full object-cover" />
                      <div className="absolute top-4 right-4 bg-[#2C5F8D] text-white p-1.5 rounded-lg shadow-sm">
                        <Users className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="p-5 space-y-2">
                      <h3 className="font-display font-bold text-base text-slate-800 leading-tight">{tm.name}</h3>
                      <span className="text-xs font-semibold text-[#FF6B35] block">{tm.role}</span>
                      <p className="text-[10px] font-medium text-slate-500 bg-slate-100 rounded px-2 py-1 w-fit leading-none">{tm.qualifications}</p>
                      <p className="text-slate-500 text-[11px] leading-relaxed pt-2 line-clamp-3">{tm.bio}</p>
                    </div>
                  </div>
                  
                  <div className="p-5 pt-0 border-t border-slate-100 mt-2 space-y-2">
                    <span className="text-[9px] uppercase font-bold text-slate-400 block">Teach Philosophy Quote:</span>
                    <p className="text-[#2C5F8D] italic text-[10px] leading-snug">"{tm.philosophy}"</p>
                  </div>
                </div>
              ))}
            </div>

            {/* School Administration contact section */}
            <div className="bg-slate-50 rounded-3xl p-6 sm:p-8 space-y-4 text-center">
              <h3 className="font-display font-semibold text-slate-800 text-base sm:text-lg">Want to discuss custom curriculum alignments for your kids?</h3>
              <p className="text-slate-500 text-xs max-w-xl mx-auto">
                Speak directly to our Lead care counselor Mr. Arthur Ssemwogerere. He is available for personal consultation slots every evening between 3:00 PM and 5:00 PM.
              </p>
              <div className="flex justify-center gap-3">
                <a href={`tel:${SCHOOL_PHONE}`} className="bg-[#2C5F8D] text-white py-2 px-5 rounded-xl font-bold text-xs pointer">
                  Call Arthur: {SCHOOL_PHONE}
                </a>
                <a href={SCHOOL_WHATSAPP} target="_blank" rel="noreferrer" className="bg-emerald-600 text-white py-2 px-5 rounded-xl font-bold text-xs pointer">
                  WhatsApp Support
                </a>
              </div>
            </div>
          </div>
        )}

        {/* ADMISSIONS PAGE */}
        {activeTab === 'admissions' && (
          <div className="max-w-6xl mx-auto py-16 px-6 space-y-16 text-left">
            <div className="text-center space-y-4">
              <span className="text-[#FF6B35] text-xs font-bold uppercase tracking-wider">Fast-Track Academic Entry 2026</span>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-800">Enrollment Process & Fee Calculator</h1>
              <div className="w-16 h-1 bg-[#2C5F8D] mx-auto rounded"></div>
              <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto">
                Enrolling your child is easy. Learn the requirements, compute custom multi-child discounts instantly below, and fill the admissions form for quick review.
              </p>
            </div>

            {/* Step by Step Admissions Tracker */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { step: "Step 1", title: "Submit Details Online", desc: "Fill out the registration contact sheet with child details, grades interest, and active phone numbers." },
                { step: "Step 2", title: "Schedule Campus Tour", desc: "Join Director Florence for physical classroom safety checks, potty system guides, and meet instructors." },
                { step: "Step 3", title: "Verify prerequisites & Start", desc: "Bring physical photocopies of immunization records, child's birth certification, and secure the uniform kits." }
              ].map((st, idx) => (
                <div key={idx} className="bg-white border p-6 rounded-2xl relative">
                  <span className="text-xs font-bold text-[#FF6B35]">{st.step}</span>
                  <h4 className="font-display font-semibold text-slate-800 text-sm sm:text-base mt-1">{st.title}</h4>
                  <p className="text-slate-500 text-xs mt-1 leading-relaxed">{st.desc}</p>
                </div>
              ))}
            </div>

            {/* Admission requirements list box */}
            <div className="bg-white border rounded-3xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="font-display font-bold text-[#2C5F8D] text-lg">Requirements by Class Loop:</h3>
                <div className="space-y-3 text-xs text-slate-600">
                  <div className="border-b pb-2 space-y-1">
                    <p className="font-bold text-slate-800">1. Nursery Section (Ages 2-3):</p>
                    <p>Birth Certificate photocopy. Fully annotated immunizations guide. Healthy spare clothes. Towels for dry nap loops.</p>
                  </div>
                  <div className="border-b pb-2 space-y-1">
                    <p className="font-bold text-slate-800">2. Pre-Primary Section (Ages 4-5):</p>
                    <p>Copy of previous school health sheets (if applicable). Immunization files. Personal child water bottles.</p>
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-slate-800">3. Primary Grades 1-6:</p>
                    <p>Photocopy of previous class progress notebooks or report cards. Entry evaluation review conducted by Arthur Ssemwogerere.</p>
                  </div>
                </div>
              </div>

              {/* DYNAMIC SIBLING DISCOUNT FEE ESTIMATOR */}
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/50 space-y-4">
                <div className="flex items-center gap-1.5 border-b pb-2">
                  <Compass className="w-5 h-5 text-orange-500" />
                  <h3 className="font-display font-bold text-slate-800 text-sm sm:text-base">Termly Tuition Fee Estimator</h3>
                </div>
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-slate-500 mb-1 font-medium">Select target Grade Section:</label>
                    <select 
                      value={estGrade} 
                      onChange={(e: any) => setEstGrade(e.target.value)}
                      className="w-full bg-white border border-slate-200 px-3 py-2 rounded-lg"
                    >
                      <option value="nursery">Nursery Program (UGX 950,000 / term)</option>
                      <option value="pre-primary">Pre-Primary Section (UGX 1,150,000 / term)</option>
                      <option value="primary">Primary Section P1-P6 (UGX 1,350,000 / term)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-500 mb-1 font-medium">Any concurrently enrolled Siblings?</label>
                    <div className="flex gap-2">
                      {[0, 1, 2, 3].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setSiblingsCount(num)}
                          className={`flex-1 py-1.5 font-bold rounded-lg border ${
                            siblingsCount === num 
                              ? 'bg-[#2C5F8D] border-[#2C5F8D] text-white' 
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {num === 0 ? "None" : num === 1 ? "1 Sibling" : num === 2 ? "2 Siblings" : "3+ Sibling"}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Calculations breakdown list box */}
                  <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2 mt-2">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Computed Term Cost Breakdown</span>
                    <ul className="space-y-1 text-[10px] text-slate-600">
                      {estimation.breakdown.map((item, idx) => (
                        <li key={idx} className="flex justify-between border-b border-slate-50 pb-1">
                          <span>{item.split(':')[0]}</span>
                          <span className="font-semibold text-slate-700">{item.split(':')[1]}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex justify-between items-center pt-2 border-t font-semibold text-xs text-slate-800">
                      <span>Estimated Term Total:</span>
                      <span className="text-[#FF6B35] font-extrabold text-sm">UGX {estimation.total.toLocaleString()}</span>
                    </div>
                    <span className="text-[9px] text-slate-400 block text-center italic mt-1">* Note: All meals packages are fully included in the core calculations.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* HIGH-CONVERTING INQUIRY FORM */}
            <div className="bg-slate-100 rounded-3xl p-6 sm:p-10 border border-slate-200/60 transition-all max-w-3xl mx-auto">
              <div className="space-y-2 text-center mb-6">
                <span className="text-xs uppercase bg-[#2C5F8D] text-white py-1 px-3 rounded-full font-bold">Fast registration</span>
                <h3 className="font-display font-bold text-slate-800 text-xl">Online Admissions Inquiry Form</h3>
                <p className="text-slate-500 text-xs">Drop your coordinates. Lead Carey arthur lists requests for same-day call backs.</p>
              </div>

              {inquirySuccess ? (
                <div className="bg-white text-green-700 p-8 rounded-2xl text-center space-y-4 border border-green-100 shadow-xl">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
                  <h4 className="font-bold text-lg">Thank You, Registration Logged Safely!</h4>
                  <p className="text-xs">Your core student specifications are registered in our admissions server. Ssemwogerere Arthur is evaluating the schedule sheet and will contact you via WhatsApp shortly.</p>
                  <p className="text-xs text-slate-400">Feel free to ask the live Admissions Chatbot on the bottom right for instantaneous directions or fee guides in Kampala!</p>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-[11px] font-semibold text-slate-700">Parent / Guardian Full Name *</label>
                      <input 
                        type="text" 
                        required
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        placeholder="e.g. Honor Sarah Kemigisha" 
                        className="w-full bg-white border border-slate-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none focus:border-[#2C5F8D]" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[11px] font-semibold text-slate-700">Email Address *</label>
                      <input 
                        type="email" 
                        required
                        value={parentEmail}
                        onChange={(e) => setParentEmail(e.target.value)}
                        placeholder="e.g. sarah@gmail.com" 
                        className="w-full bg-white border border-slate-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none focus:border-[#2C5F8D]" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="block text-[11px] font-semibold text-slate-700">Telephone / WhatsApp *</label>
                      <input 
                        type="text" 
                        required
                        value={parentPhone}
                        onChange={(e) => setParentPhone(e.target.value)}
                        placeholder="e.g. 0772 558833" 
                        className="w-full bg-white border border-slate-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none focus:border-[#2C5F8D]" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[11px] font-semibold text-slate-700">Child's Primary Name</label>
                      <input 
                        type="text" 
                        value={childName}
                        onChange={(e) => setChildName(e.target.value)}
                        placeholder="e.g. Ethan Katende" 
                        className="w-full bg-white border border-slate-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none focus:border-[#2C5F8D]" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[11px] font-semibold text-slate-700">Child's Age (Years)</label>
                      <input 
                        type="text" 
                        value={childAge}
                        onChange={(e) => setChildAge(e.target.value)}
                        placeholder="e.g. 4" 
                        className="w-full bg-white border border-slate-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none focus:border-[#2C5F8D]" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-[11px] font-semibold text-slate-700">Applying for Term Loop</label>
                      <select 
                        value={gradeInterest}
                        onChange={(e) => setGradeInterest(e.target.value)}
                        className="w-full bg-white border border-slate-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none focus:border-[#2C5F8D]"
                      >
                        <option value="Nursery Program">Nursery Program (Age 2-3)</option>
                        <option value="Pre-Primary">Pre-Primary (Age 4-5)</option>
                        <option value="Primary Grade 1">Primary Grade 1</option>
                        <option value="Primary Grade 2">Primary Grade 2-6</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[11px] font-semibold text-slate-700">Core Request Type</label>
                      <select
                        value={inquiryType}
                        onChange={(e: any) => setInquiryType(e.target.value)}
                        className="w-full bg-white border border-slate-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none focus:border-[#2C5F8D]"
                      >
                        <option value="general">General Admissions Question</option>
                        <option value="tour">Book Campus Tour Visit</option>
                        <option value="admission">Full Registration Application</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[11px] font-semibold text-slate-700">Provide any specific considerations: (allergies, shuttle pickups, timeline)</label>
                    <textarea 
                      rows={3}
                      value={inquiryMessage}
                      onChange={(e) => setInquiryMessage(e.target.value)}
                      placeholder="e.g. My daughter is allergic to soy beans. We request pickup parameters around Buziga area."
                      className="w-full bg-white border border-slate-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none focus:border-[#2C5F8D]"
                    />
                  </div>

                  <div className="text-center pt-2">
                    <span className="text-[10px] text-slate-400 block mb-2 leading-none">⚠️ High confidentiality guaranteed under standard Uganda Privacy provisions.</span>
                    <button
                      type="submit"
                      disabled={submittingInquiry}
                      className="w-full sm:w-auto bg-[#FF6B35] hover:bg-orange-600 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg transition-all cursor-pointer text-xs"
                    >
                      {submittingInquiry ? "Registering records..." : "Submit My Admissions Request"}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* ADMISSSIONS RECEIVED SHEETS LOG (TO SHOW INTEGRATED WORKFLOW) */}
            <div className="space-y-4 max-w-lg mx-auto bg-white p-6 rounded-2xl border border-slate-100">
              <h4 className="font-display font-semibold text-slate-700 text-xs text-center uppercase tracking-wider">Live Admissions Desk Status Log</h4>
              <p className="text-[10px] text-slate-400 text-center uppercase">Updating in real-time from server logs</p>
              <div className="space-y-2">
                {inquiries.slice(0, 3).map((inq) => (
                  <div key={inq.id} className="bg-slate-50 p-3 rounded-xl flex justify-between items-center text-[10px]">
                    <div>
                      <span className="font-bold text-slate-800">{inq.parentName}</span>
                      <span className="text-slate-500 block">Grade Interest: {inq.gradeInterest} ({inq.type.toUpperCase()})</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded font-bold ${
                      inq.status === 'Scheduled' ? 'bg-indigo-100 text-indigo-700' : 'bg-orange-100 text-orange-700'
                    }`}>
                      {inq.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PARENT PORTAL PAGE */}
        {activeTab === 'portal' && (
          <div className="max-w-6xl mx-auto py-16 px-6 space-y-16 text-left">
            <div className="text-center space-y-4">
              <span className="text-[#2C5F8D] text-xs font-bold uppercase tracking-wider">Mild Care Parents Interactive Board</span>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-800">Secure Parent Portal & School Life</h1>
              <div className="w-16 h-1 bg-[#FF6B35] mx-auto rounded"></div>
              <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto">
                Review weekly term grades, check attendance trackers, and track what your children eat! Authenticate using sample testing metrics.
              </p>
            </div>

            {/* Simulated login or logged-in status */}
            {!portalLoggedIn ? (
              <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-md">
                <div className="space-y-2 text-center mb-6">
                  <div className="bg-[#2C5F8D] text-white w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-sm">
                    <UserCheck className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-semibold text-slate-800 text-lg">Parent Login Console</h3>
                  <p className="text-xs text-slate-400">Apply demo credential parameters to preview child report tracking metrics.</p>
                </div>

                {portalError && (
                  <div className="bg-amber-50 text-amber-700 text-[10px] p-3 rounded-lg border border-amber-200 mb-4 font-medium">
                    {portalError}
                  </div>
                )}

                <form onSubmit={handlePortalLogin} className="space-y-4">
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider">Demo Username</label>
                    <input 
                      type="text" 
                      required
                      value={portalUsername}
                      onChange={(e) => setPortalUsername(e.target.value)}
                      placeholder="e.g. derrick" 
                      className="w-full bg-slate-50 border px-3 py-2 text-xs rounded-xl focus:outline-none focus:border-[#2C5F8D]" 
                    />
                    <span className="text-[9px] text-slate-400 block pl-1">Suggestion: use lowercase "<b>derrick</b>"</span>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider">Demo Password</label>
                    <input 
                      type="password" 
                      required
                      value={portalPassword}
                      onChange={(e) => setPortalPassword(e.target.value)}
                      placeholder="e.g. parent2026" 
                      className="w-full bg-slate-50 border px-3 py-2 text-xs rounded-xl focus:outline-none focus:border-[#2C5F8D]" 
                    />
                    <span className="text-[9px] text-slate-400 block pl-1">Suggestion: use "<b>parent2026</b>"</span>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#2C5F8D] hover:bg-[#1E4264] text-white font-bold py-2.5 rounded-xl transition-all cursor-pointer text-xs"
                  >
                    Authenticate Parental Panel
                  </button>
                </form>
              </div>
            ) : (
              <div className="space-y-8">
                {/* Logged in Welcome Board */}
                <div className="bg-gradient-to-r from-[#2C5F8D] to-[#1E4264] text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <span className="bg-white/10 text-orange-400 text-[10px] font-bold py-1 px-3 rounded-full mb-1 inline-block uppercase tracking-wider">Logged in active panel</span>
                    <h2 className="text-xl sm:text-2xl font-display font-bold">Welcome back, Sarah Kemigisha!</h2>
                    <p className="text-xs text-slate-200">Reviewing real-time updates for: <b className="text-[#FF6B35]">{MOCK_DASHBOARD.studentName}</b></p>
                  </div>
                  <button 
                    onClick={() => {
                      setPortalLoggedIn(false);
                      setPortalUsername('');
                      setPortalPassword('');
                    }}
                    className="bg-white/10 hover:bg-white/20 text-white font-semibold text-xs py-2 px-4 rounded-xl border border-white/20 transition-all cursor-pointer"
                  >
                    Log Out Portal
                  </button>
                </div>

                {/* Dashboard layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left stats & grades */}
                  <div className="lg:col-span-8 space-y-6">
                    {/* Grades Table */}
                    <div className="bg-white rounded-2xl border p-6 shadow-sm space-y-4">
                      <div className="flex justify-between items-center border-b pb-2">
                        <h3 className="font-display font-bold text-slate-800 text-sm sm:text-base">Termly Continuous Academic Scores</h3>
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded">
                          {MOCK_DASHBOARD.term}
                        </span>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-[11px] text-slate-700 text-left">
                          <thead>
                            <tr className="bg-slate-50 border-b text-slate-400 font-semibold uppercase text-[9px]">
                              <th className="p-3">Course domain</th>
                              <th className="p-3 text-center">Score</th>
                              <th className="p-3 text-center">Assigned Grade</th>
                              <th className="p-3">Teacher Evaluator Remarks</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {MOCK_DASHBOARD.academicProgress.map((prog, idx) => (
                              <tr key={idx} className="hover:bg-slate-50/50">
                                <td className="p-3 font-semibold text-slate-800">{prog.subject}</td>
                                <td className="p-3 text-center font-bold text-[#2C5F8D]">{prog.score}%</td>
                                <td className="p-3 text-center font-bold text-emerald-600">{prog.grade}</td>
                                <td className="p-3 text-slate-500 leading-relaxed text-[10px]">{prog.comment}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Attendance stats */}
                    <div className="bg-white rounded-2xl border p-6 shadow-sm grid grid-cols-3 gap-4 text-center">
                      <div>
                        <span className="text-[10px] uppercase text-slate-400 font-bold block">Assessed days</span>
                        <span className="text-xl font-bold text-slate-800">{MOCK_DASHBOARD.attendance.totalDays}</span>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase text-slate-400 font-bold block text-emerald-600">Present</span>
                        <span className="text-xl font-bold text-emerald-600">{MOCK_DASHBOARD.attendance.present}</span>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase text-slate-400 font-bold block text-red-500">Absent</span>
                        <span className="text-xl font-bold text-red-500">{MOCK_DASHBOARD.attendance.absent}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: School Announcements & Lunch Menu */}
                  <div className="lg:col-span-4 space-y-6">
                    {/* Announcements list */}
                    <div className="bg-white rounded-2xl border p-6 shadow-sm space-y-4">
                      <h4 className="font-display font-semibold text-slate-800 text-sm border-b pb-2 flex items-center gap-1.5">
                        <Calendar className="w-4.5 h-4.5 text-[#FF6B35]" /> Office Announcements
                      </h4>
                      <div className="space-y-4">
                        {MOCK_DASHBOARD.announcements.map((ann) => (
                          <div key={ann.id} className="bg-amber-50/60 p-3.5 rounded-xl border border-amber-100/50 space-y-1.5 text-xs text-slate-600">
                            <span className="text-[9px] text-[#2C5F8D] font-bold block">{ann.date}</span>
                            <h5 className="font-bold text-slate-800 leading-tight text-xs">{ann.title}</h5>
                            <p className="text-[11px] text-slate-500 leading-snug">{ann.content}</p>
                            <span className="text-[9px] text-slate-400 block pt-1 font-medium">— {ann.sender}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* LUNCH MENU WIDGET (REALLY DETAILED) */}
                    <div className="bg-white rounded-2xl border p-6 shadow-sm space-y-4">
                      <h4 className="font-display font-semibold text-slate-800 text-sm border-b pb-2 flex items-center gap-1.5">
                        <Utensils className="w-4.5 h-4.5 text-teal-600" /> Healthy Lunch Weekly Menu
                      </h4>
                      <div className="space-y-2 text-[10px] text-slate-600">
                        {MOCK_LUNCH_MENU.map((dayItem, dIdx) => (
                          <div key={dIdx} className="border-b border-slate-50 pb-2 last:border-0 last:pb-0">
                            <span className="font-bold text-slate-800 block text-[11px] text-[#2C5F8D] mb-0.5">{dayItem.day} Menu</span>
                            <p className="leading-snug text-slate-500">{dayItem.meal}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* BLOG / NEWS SECTION */}
        {activeTab === 'blog' && (
          <div className="max-w-6xl mx-auto py-16 px-6 space-y-12 text-left">
            <div className="text-center space-y-4">
              <span className="text-[#2C5F8D] text-xs font-bold uppercase tracking-wider">Educational Insights & Guides</span>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-800">The Mild Care Parents Library</h1>
              <div className="w-16 h-1 bg-[#FF6B35] mx-auto rounded"></div>
              <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto">
                Read practical insights on sensory brain loop activations, screen limiting advice, and modern STEM updates written by our school founder Dr. Florence.
              </p>
            </div>

            {/* Category Filter buttons */}
            <div className="flex flex-wrap justify-center gap-2">
              {['All', 'Tips', 'News'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setBlogFilter(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                    blogFilter === cat 
                      ? 'bg-[#2C5F8D] text-white' 
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* list posts */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {BLOG_DATA
                .filter(post => blogFilter === 'All' || post.category === blogFilter)
                .map((post) => (
                  <div key={post.id} className="bg-white rounded-3xl overflow-hidden border border-slate-200/60 shadow-sm flex flex-col justify-between group hover:shadow-md transition-all">
                    <div>
                      <div className="h-48 bg-slate-100 overflow-hidden relative">
                        <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-101 transition-transform" />
                        <span className="absolute top-4 left-4 bg-[#FF6B35] text-white text-[9px] font-bold uppercase py-1 px-2.5 rounded">
                          {post.category}
                        </span>
                      </div>
                      <div className="p-5 space-y-2">
                        <span className="text-[10px] text-slate-400 font-semibold block">{post.date} • {post.readTime}</span>
                        <h3 className="font-display font-bold text-base text-slate-800 group-hover:text-[#2C5F8D] transition-colors leading-snug">{post.title}</h3>
                        <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">{post.excerpt}</p>
                      </div>
                    </div>
                    <div className="p-5 pt-0 border-t border-slate-100/60 mt-2 flex justify-between items-center text-[10px]">
                      <div>
                        <span className="font-bold text-slate-700 block">{post.author}</span>
                        <span className="text-slate-400 block">{post.authorRole}</span>
                      </div>
                      <button 
                        onClick={() => setSelectedBlogPost(post)}
                        className="text-[#2C5F8D] font-bold hover:underline cursor-pointer flex items-center gap-0.5"
                      >
                        Read Post <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* CONTACT US PAGE */}
        {activeTab === 'contact' && (
          <div className="max-w-6xl mx-auto py-16 px-6 space-y-16 text-left">
            <div className="text-center space-y-4">
              <span className="text-[#FF6B35] text-xs font-bold uppercase tracking-wider font-semibold">Multiple Conversion Pathways</span>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-800">Reach Our Kampala Registrar Desk</h1>
              <div className="w-16 h-1 bg-[#2C5F8D] mx-auto rounded"></div>
              <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto">
                Got a quick question, shuttle pick up area inquiry, sibling cost check, or requesting a customized handbook copy? Drop details below.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Column: physical information links */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-white border rounded-3xl p-6 sm:p-8 space-y-5">
                  <h3 className="font-display font-bold text-slate-800 text-lg">Official Physical Coordinates</h3>
                  
                  <div className="flex gap-4 items-start text-xs text-slate-600">
                    <div className="bg-[#2C5F8D] text-white p-2.5 rounded-xl">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 block text-xs sm:text-sm">Campus Landmark Address</p>
                      <p className="text-slate-500 mt-1 leading-relaxed">{SCHOOL_ADDRESS}</p>
                      <p className="text-orange-500 font-semibold mt-1"> Landmarks: Near Speke Resort and Lake Victoria Coastline.</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start text-xs text-slate-600">
                    <div className="bg-orange-100 text-orange-600 p-2.5 rounded-xl">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 block">Lead Care Phone Desk</p>
                      <p className="text-slate-500 mt-0.5 font-bold">{SCHOOL_PHONE}</p>
                      <a href={SCHOOL_WHATSAPP} target="_blank" rel="noreferrer" className="text-emerald-600 font-semibold block mt-0.5 underline">Tap to chat instantly via WhatsApp</a>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start text-xs text-slate-600">
                    <div className="bg-teal-100 text-[#2C5F8D] p-2.5 rounded-xl">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 block">Official Registrations Email</p>
                      <p className="text-slate-500 mt-0.5 font-semibold text-xs sm:text-sm">{SCHOOL_EMAIL}</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start text-xs text-slate-600">
                    <div className="bg-slate-100 text-slate-600 p-2.5 rounded-xl">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 block">Registrations Office Hours</p>
                      <p className="text-slate-500 mt-0.5 leading-relaxed font-semibold">{SCHOOL_HOURS}</p>
                    </div>
                  </div>
                </div>

                {/* Local Landmarks Directions Maps Assist */}
                <div className="bg-blue-50/70 border border-blue-200/50 rounded-2xl p-6 space-y-3">
                  <h4 className="font-display font-semibold text-[#2C5F8D] text-sm">🚙 Quick Transit Directions Guide:</h4>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    If traveling from <b>Kampala Central</b>: branch off the Kabalagala route following Ggaba road, slide right and enter Ggaba-Munyonyo main highway leading straight toward Lake Victoriacoastline. Our secure gates sit right near the famous Speke Resort Munyonyo exit paths.
                  </p>
                </div>
              </div>

              {/* Right Column: High converting inquiry message box */}
              <div className="lg:col-span-7 bg-white border rounded-3xl p-6 sm:p-8 space-y-4">
                <h3 className="font-display font-semibold text-slate-800 text-lg">Direct admissions Inquiry Submission</h3>
                <p className="text-xs text-slate-500 mb-4">We reply to every email message query within 12-24 hours. Drop specifications below.</p>
                
                {inquirySuccess ? (
                  <div className="bg-green-50 text-green-700 p-6 rounded-2xl text-center space-y-3">
                    <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
                    <h4 className="font-bold">Admissions Inquiry Dispatched Safely!</h4>
                    <p className="text-xs">Your inquiry was logged into our Munyonyo servers. Ssemwogerere Arthur’s office is scheduling call-back blocks right now!</p>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-3">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <input 
                          type="text" 
                          required 
                          placeholder="Your Name *" 
                          value={parentName}
                          onChange={(e) => setParentName(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2 text-xs rounded-xl focus:border-[#2C5F8D]" 
                        />
                      </div>
                      <div>
                        <input 
                          type="email" 
                          required 
                          placeholder="Your Email *" 
                          value={parentEmail}
                          onChange={(e) => setParentEmail(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2 text-xs rounded-xl focus:border-[#2C5F8D]" 
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <input 
                          type="text" 
                          required 
                          placeholder="Phone / Whatsapp *" 
                          value={parentPhone}
                          onChange={(e) => setParentPhone(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2 text-xs rounded-xl focus:border-[#2C5F8D]" 
                        />
                      </div>
                      <div>
                        <input 
                          type="text" 
                          placeholder="Child's Age (Optional)" 
                          value={childAge}
                          onChange={(e) => setChildAge(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2 text-xs rounded-xl" 
                        />
                      </div>
                    </div>
                    <div>
                      <textarea 
                        rows={3} 
                        required
                        placeholder="Core message or tour schedules..." 
                        value={inquiryMessage}
                        onChange={(e) => setInquiryMessage(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2 text-xs rounded-xl focus:border-[#2C5F8D]" 
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={submittingInquiry}
                      className="w-full bg-[#FF6B35] hover:bg-orange-600 text-white font-bold py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
                    >
                      {submittingInquiry ? "Dispatching..." : "Submit My Admissions Message"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* FOOTER AREA */}
      <footer className="bg-slate-900 text-white py-12 px-6 border-t border-slate-800 text-left">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-display font-bold text-lg text-slate-200">Mild Care Parents School Munyonyo</h3>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Premium, highly secure early childhood development nursery and primary grades based center located along Ggaba-Munyonyo Road, near Speke Resort in Kampala Uganda. High nutrition standard program incorporated in tuition.
            </p>
            <div className="text-xs text-slate-400 space-y-1">
              <p>📍 {SCHOOL_ADDRESS}</p>
              <p>📞 Phone desk: {SCHOOL_PHONE}</p>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="font-display font-semibold text-slate-200 text-xs sm:text-sm">Quick Links</h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li><button onClick={() => setActiveTab('about')} className="hover:text-[#FF6B35]">Our Story & Milestones</button></li>
              <li><button onClick={() => setActiveTab('programs')} className="hover:text-[#FF6B35]">Programs & Schedules</button></li>
              <li><button onClick={() => setActiveTab('why')} className="hover:text-[#FF6B35]">Why Choose Mild Care</button></li>
              <li><button onClick={() => setActiveTab('facilities')} className="hover:text-[#FF6B35]">Our Secure Infrastructure</button></li>
              <li><button onClick={() => setActiveTab('team')} className="hover:text-[#FF6B35]">Meet Vetted Staff</button></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="font-display font-semibold text-slate-200 text-xs sm:text-sm">Action Corners</h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li><button onClick={() => setActiveTab('admissions')} className="hover:text-[#FF6B35]">Schedule A Tour Tour</button></li>
              <li><button onClick={() => setActiveTab('admissions')} className="hover:text-[#FF6B35]">Sibling estimation Calculator</button></li>
              <li><button onClick={() => setActiveTab('portal')} className="hover:text-[#FF6B35]">Secure Parent Logins</button></li>
              <li><button onClick={() => setActiveTab('blog')} className="hover:text-[#FF6B35]">Childhood Tips Library</button></li>
              <li><button onClick={() => setActiveTab('contact')} className="hover:text-[#FF6B35]">Location Maps</button></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display font-semibold text-slate-200 text-xs sm:text-sm">Parent Admissions Newsletter</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Drop your email address below to receive educational tips, developmental sensory guidelines, and tuition announcements directly.
            </p>

            {newsletterSuccess ? (
              <div className="text-green-400 text-xs font-bold bg-[#2C5F8D]/10 p-2.5 rounded-lg border border-green-500/20">
                🎉 Subscribed Successfully! Thank you!
              </div>
            ) : (
              <form onSubmit={submitNewsletter} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Parent's email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#FF6B35] flex-1"
                />
                <button
                  type="submit"
                  className="bg-[#2C5F8D] hover:bg-[#1E4264] text-white px-3.5 py-1.5 rounded-xl font-bold text-xs cursor-pointer"
                >
                  Join List
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400 text-center sm:text-left">
          <p>© 2026 {SCHOOL_NAME} Munyonyo. All Rights Reserved. Fully Certified by Kampala & Uganda Education Board Councils.</p>
          <div className="flex gap-4">
            <a href="#privacy" className="hover:underline">Privacy Guidelines</a>
            <a href="#terms" className="hover:underline">Parent Code of Conduct</a>
          </div>
        </div>
      </footer>

      {/* FLOATING GEMINI CHATBOT ASSISTANT */}
      <AIAssistant />

      {/* DETAILED DIALOG MODAL FOR EXTRACTED PROGRAM Highlights BOOKLETS */}
      {selectedProgram && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl p-6 sm:p-8 space-y-4 border text-left">
            <div className="flex justify-between items-start border-b pb-3">
              <div>
                <h3 className="font-display font-extrabold text-[#2C5F8D] text-lg sm:text-xl">{selectedProgram.name} Booklet</h3>
                <span className="text-xs text-slate-400 block font-semibold">Assessment & Activities Sheet</span>
              </div>
              <button 
                onClick={() => setSelectedProgram(null)}
                className="bg-slate-100 hover:bg-slate-200 p-2 rounded-full font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-slate-600 text-xs leading-relaxed">{selectedProgram.overview}</p>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-slate-800 flex items-center gap-1.5"><Star className="w-4 h-4 text-orange-500" /> Learning Domains Covered Daily:</p>
                <ul className="text-slate-500 text-[11px] list-disc pl-5">
                  {(selectedProgram.learningDomains || selectedProgram.curriculumHighlights).map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-1.5 bg-slate-50 p-3.5 rounded-xl">
                <p className="text-xs font-bold text-slate-800">🕒 Standard Morning to Afternoon Schedule:</p>
                <ol className="text-slate-600 text-[10px] space-y-1 pl-1">
                  {selectedProgram.scheduleSnapshot.map((snap, idx) => (
                    <li key={idx} className="flex gap-1.5">
                      <span className="font-bold text-[#2C5F8D]">{idx + 1}.</span>
                      <span>{snap}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-bold text-slate-800">🏆 Exclusive Extracurricular Options Included:</p>
                <div className="flex flex-wrap gap-1.5">
                  {(selectedProgram.extracurriculars || []).map((ex, idx) => (
                    <span key={idx} className="bg-[#FF6B35]/10 text-[#FF6B35] font-bold text-[9px] px-2 py-0.5 rounded">
                      {ex}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-1 bg-blue-50/50 p-3 rounded-xl text-[10px] border">
                <div className="flex justify-between">
                  <span>Admissions assessment:</span>
                  <span className="font-bold">{(selectedProgram.assessmentMethods || [])[0]}</span>
                </div>
                <div className="flex justify-between mt-1 pt-1 border-t border-blue-100/40 text-[#2C5F8D]">
                  <span>Term Session Size limit:</span>
                  <span className="font-bold">{selectedProgram.classSize} children in max-loop</span>
                </div>
              </div>
            </div>

            <div className="pt-2 flex gap-2">
              <button
                onClick={() => {
                  setSelectedProgram(null);
                  setActiveTab('admissions');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex-1 bg-[#2C5F8D] hover:bg-[#1E4264] text-white py-2.5 rounded-xl text-xs font-bold text-center cursor-pointer"
              >
                Register For This Program
              </button>
              <button
                onClick={() => setSelectedProgram(null)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 py-2.5 rounded-xl text-xs font-bold text-center cursor-pointer"
              >
                Close details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DETAILED VIEW FOR FULL BLOG POST ENTRANCE */}
      {selectedBlogPost && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 space-y-4 border text-left">
            <div className="flex justify-between items-start border-b pb-3">
              <div>
                <span className="text-[10px] bg-orange-100 text-orange-700 font-bold px-2 py-0.5 rounded tracking-wide uppercase">
                  {selectedBlogPost.category} Category
                </span>
                <h3 className="font-display font-extrabold text-[#2C5F8D] text-lg sm:text-xl mt-1.5 leading-snug">{selectedBlogPost.title}</h3>
                <span className="text-[10px] text-slate-400 block font-semibold mt-1">Written by {selectedBlogPost.author} • {selectedBlogPost.date}</span>
              </div>
              <button 
                onClick={() => setSelectedBlogPost(null)}
                className="bg-slate-100 hover:bg-slate-200 p-2 rounded-full font-bold cursor-pointer shrink-0"
              >
                ✕
              </button>
            </div>

            <div className="h-56 rounded-2xl overflow-hidden bg-slate-100">
              <img src={selectedBlogPost.image} alt={selectedBlogPost.title} className="w-full h-full object-cover" />
            </div>

            <div className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans space-y-4 pt-2">
              {selectedBlogPost.content.split('\n\n').map((para, pIdx) => (
                <p key={pIdx}>{para}</p>
              ))}
            </div>

            <div className="bg-slate-50 p-4 rounded-xl flex items-center justify-between text-xs border">
              <div>
                <span className="font-bold text-slate-800">{selectedBlogPost.author}</span>
                <span className="text-slate-400 block text-[10px]">{selectedBlogPost.authorRole}</span>
              </div>
              <button
                onClick={() => {
                  setSelectedBlogPost(null);
                  setActiveTab('admissions');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-[#FF6B35] hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg text-[10px] cursor-pointer"
              >
                Book A School Tour Tour
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
