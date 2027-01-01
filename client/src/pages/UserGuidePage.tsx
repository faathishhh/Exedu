
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    BookOpen,
    Search,
    ChevronDown,
    ArrowRight,
    Sparkles,
    UserRound,
    LayoutTemplate,
    FileText,
    GraduationCap,
    BriefcaseBusiness,
    Code2,
    FolderKanban,
    Award,
    Eye,
    Download,
    Globe,
    ChartNoAxesCombined,
    Settings,
    CircleHelp,
    CheckCircle2,
    Lightbulb,
} from "lucide-react";

import ExeduHero from "./ExeduHero";
import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";

type GuideChapter = {
    id: string;
    number: string;
    title: string;
    description: string;
    icon: React.ElementType;
    route?: string;
    action?: string;
    steps: string[];
    tip?: string;
};

const chapters: GuideChapter[] = [
    {
        id: "getting-started",
        number: "01",
        title: "Getting Started with EXEDU",
        description: "Understand your workspace and begin your CV-building journey.",
        icon: Sparkles,
        route: "/dashboard",
        action: "Open Dashboard",
        steps: [
            "Log in to your EXEDU account using your registered email and password.",
            "After login, you will arrive at your Dashboard.",
            "Explore the overview cards to understand your CV count, published CVs and total views.",
            "Use the navigation sidebar to access your CVs, templates, analytics, profile and settings.",
            "Select Create New CV or Explore Templates to begin creating your first CV.",
        ],
        tip: "Complete your profile before creating your CV to make the process easier.",
    },
    {
        id: "profile",
        number: "02",
        title: "Complete Your Profile",
        description: "Add your personal and professional information.",
        icon: UserRound,
        route: "/profile",
        action: "Open My Profile",
        steps: [
            "Open My Profile from the application navigation.",
            "Upload a clear professional profile photo if you want one.",
            "Review your full name and registered email address.",
            "Add your phone number and location.",
            "Enter your professional title, such as Frontend Developer or Software Engineer.",
            "Write a short professional biography.",
            "Add your LinkedIn and portfolio URLs if available.",
            "Save your changes and review your profile completion percentage.",
        ],
        tip: "Use accurate contact information and professional links that employers can access.",
    },
    {
        id: "templates",
        number: "03",
        title: "Explore CV Templates",
        description: "Choose a design that suits your career and professional style.",
        icon: LayoutTemplate,
        route: "/templates",
        action: "Explore Templates",
        steps: [
            "Open the Templates page.",
            "Browse the available CV designs.",
            "Compare the layouts, typography, colors and overall appearance.",
            "Choose a template that suits your industry and experience.",
            "Select the template's create option to start a CV.",
            "Enter a suitable title for your CV when prompted.",
            "Open the CV editor to begin adding your information.",
        ],
        tip: "Choose a readable, professional layout that makes your most relevant experience easy to find.",
    },
    {
        id: "create-cv",
        number: "04",
        title: "Create and Manage Your CV",
        description: "Create a CV and organize your professional documents.",
        icon: FileText,
        route: "/cvs",
        action: "View My CVs",
        steps: [
            "Open the Templates page and select your preferred design.",
            "Create a new CV using that template.",
            "Give your CV a meaningful title.",
            "Open the CV Builder to enter and organize your information.",
            "Use the editor to complete the available CV sections.",
            "Return to My CVs to view and manage your documents.",
            "Open an existing CV whenever you want to continue editing it.",
        ],
        tip: "You can create separate CVs for different job roles, such as frontend development and full-stack development.",
    },
    {
        id: "education",
        number: "05",
        title: "Add Education Details",
        description: "Show your academic background and qualifications.",
        icon: GraduationCap,
        steps: [
            "Open the CV you want to edit.",
            "Navigate to the Education section in the CV Builder.",
            "Enter your qualification or degree.",
            "Add the institution or college name.",
            "Provide the relevant dates and other requested information.",
            "Review your entries for spelling and date accuracy.",
            "Save the section using the available save option.",
        ],
        tip: "List your most recent qualification first when the editor supports multiple entries.",
    },
    {
        id: "experience",
        number: "06",
        title: "Add Work Experience",
        description: "Present your employment, internships and practical experience.",
        icon: BriefcaseBusiness,
        steps: [
            "Open the Experience section in the CV Builder.",
            "Enter your job title or role.",
            "Add the company or organization name.",
            "Provide your employment dates and other requested details.",
            "Describe your responsibilities and contributions.",
            "Use clear action words and focus on relevant achievements.",
            "Save your experience entry.",
        ],
        tip: "If you are a fresher, include relevant training, academic work or practical experience where appropriate. Describe it accurately.",
    },
    {
        id: "skills",
        number: "07",
        title: "Add Your Skills",
        description: "Highlight the technical and professional skills you possess.",
        icon: Code2,
        steps: [
            "Open the Skills section in the CV Builder.",
            "Enter a skill you genuinely have.",
            "Add other relevant technical or professional skills.",
            "Review the spelling and consistency of each skill.",
            "Save your skills.",
        ],
        tip: "Prioritize skills that match the job description. Avoid adding technologies you cannot confidently discuss.",
    },
    {
        id: "projects",
        number: "08",
        title: "Add Projects",
        description: "Showcase practical work and demonstrate your abilities.",
        icon: FolderKanban,
        steps: [
            "Open the Projects section in the CV Builder.",
            "Enter the project name.",
            "Describe what the project does and the problem it solves.",
            "Mention the technologies and tools used.",
            "Explain your contribution and the features you implemented.",
            "Add a project URL or repository link if the form provides that option.",
            "Save the project entry.",
        ],
        tip: "Explain your own contribution clearly, especially when describing team or academic projects.",
    },
    {
        id: "certifications",
        number: "09",
        title: "Add Certifications",
        description: "Include courses, certificates and professional training.",
        icon: Award,
        steps: [
            "Open the Certifications section.",
            "Enter the certification or course name.",
            "Add the issuing organization.",
            "Provide the issue date and other requested details.",
            "Add a credential link if available.",
            "Save the certification.",
        ],
        tip: "Include relevant and genuine certifications. Keep the information consistent with your certificate.",
    },
    {
        id: "preview",
        number: "10",
        title: "Preview and Customize Your CV",
        description: "Review your CV before downloading or publishing it.",
        icon: Eye,
        steps: [
            "Open your CV in the CV Builder.",
            "Review the live preview of your document.",
            "Check your name, contact details and professional title.",
            "Review education, experience, skills, projects and certifications.",
            "Check spacing, readability and the overall layout.",
            "Return to the relevant editor section to correct any mistakes.",
            "Review the final CV again before sharing it.",
        ],
        tip: "Read the entire CV once from top to bottom. A well-organized CV should be easy to scan.",
    },
    {
        id: "download",
        number: "11",
        title: "Download Your CV as PDF",
        description: "Export your completed CV for applications and sharing.",
        icon: Download,
        steps: [
            "Open the CV you want to export.",
            "Review the CV preview and make sure your information is correct.",
            "Find the PDF download option in the CV preview.",
            "Select the download option.",
            "Open the downloaded PDF and check its formatting.",
            "Keep a copy of the final PDF for job applications.",
        ],
        tip: "Always open the exported PDF before sending it to an employer to check page breaks and formatting.",
    },
    {
        id: "publish",
        number: "12",
        title: "Publish and Share Your CV",
        description: "Make your CV available through its public link.",
        icon: Globe,
        steps: [
            "Open the CV you want to share.",
            "Review the information you intend to make public.",
            "Use the available Publish option in the CV Builder.",
            "After publishing, locate the public CV link.",
            "Open the link to check how your CV appears to visitors.",
            "Share the public link with recruiters or employers when appropriate.",
            "Use the Unpublish option if you no longer want the CV to be publicly accessible.",
        ],
        tip: "Only publish information you are comfortable making publicly accessible.",
    },
    {
        id: "analytics",
        number: "13",
        title: "Understand Your Analytics",
        description: "Monitor the activity and performance of your CVs.",
        icon: ChartNoAxesCombined,
        route: "/analytics",
        action: "Open Analytics",
        steps: [
            "Open the Analytics page from your navigation.",
            "Review the available CV statistics.",
            "Check the views recorded for your published CVs.",
            "Review the activity information available in your account.",
            "Use the Dashboard for a quick overview of recent activity and performance.",
        ],
        tip: "Use view statistics as one indicator of engagement, not as a guarantee of job application success.",
    },
    {
        id: "settings",
        number: "14",
        title: "Manage Account Settings",
        description: "Review your account preferences and available settings.",
        icon: Settings,
        route: "/settings",
        action: "Open Settings",
        steps: [
            "Open Settings from the application navigation.",
            "Review the settings and account options available to you.",
            "Make changes only after checking the information carefully.",
            "Follow the confirmation steps shown by the application.",
        ],
        tip: "Be careful when using account deletion or other actions that may permanently affect your account.",
    },
];

const quickChecklist = [
    "Complete my profile",
    "Choose a CV template",
    "Add my education details",
    "Add my experience",
    "Add my skills",
    "Add my projects",
    "Add my certifications",
    "Preview my CV",
    "Download my CV",
];

export default function UserGuidePage() {
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [activeChapter, setActiveChapter] = useState<string | null>(
        "getting-started"
    );
    const [completedTasks, setCompletedTasks] = useState<string[]>([]);

    const filteredChapters = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) return chapters;

        return chapters.filter((chapter) => {
            const searchableText = [
                chapter.title,
                chapter.description,
                ...chapter.steps,
                chapter.tip ?? "",
            ]
                .join(" ")
                .toLowerCase();

            return searchableText.includes(query);
        });
    }, [search]);

    const toggleTask = (task: string) => {
        setCompletedTasks((current) =>
            current.includes(task)
                ? current.filter((item) => item !== task)
                : [...current, task]
        );
    };

    const progress = Math.round(
        (completedTasks.length / quickChecklist.length) * 100
    );

    return (
        <div className="min-h-screen overflow-x-hidden bg-[#F9F9F9]">
            <Sidebar />

            <main className="min-h-screen min-w-0 md:ml-[268px]">
                <Header />

                <div className="ex-page mx-auto max-w-[1500px] space-y-8 p-4 sm:p-6 lg:p-10">
                    {/* Hero */}
                    <section className="relative isolate overflow-hidden rounded-[30px] border border-black/10 bg-[#F9F9F9] p-7 shadow-2xl shadow-[#0B0B0C]/10 sm:p-10 lg:p-12">
<ExeduHero />

                        <div className="pointer-events-none absolute right-12 top-10 hidden h-56 w-56 rounded-full border border-black/15 sm:block" />
                        <div className="pointer-events-none absolute right-24 top-22 hidden h-32 w-32 rounded-full border border-black/15 sm:block" />

                        <div className="relative z-10 max-w-3xl">
                            <div className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/80 px-4 py-2 text-[9px] font-black tracking-[0.18em] text-[#0B0B0C]">
                                <BookOpen size={13} />
                                EXEDU DOCUMENTATION
                            </div>

                            <h2 className="mt-7 text-4xl font-black leading-tight tracking-[-0.06em] text-[#0B0B0C] sm:text-5xl lg:text-6xl">
                                Your guide to
                                <br />
                                <span className="bg-gradient-to-r from-[#0B0B0C] via-[#0B0B0C] to-[#0B0B0C] bg-clip-text text-transparent">
                                    building your future.
                                </span>
                            </h2>

                            <p className="mt-6 max-w-xl text-sm leading-7 text-[#45454B] sm:text-base">
                                Everything you need to know about using EXEDU. Learn how to
                                create, customize, download and share your professional CV,
                                one step at a time.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-3">
                                <button
                                    type="button"
                                    onClick={() => navigate("/templates")}
                                    className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#0B0B0C] to-[#0B0B0C] px-6 py-4 text-sm font-bold !text-white shadow-xl shadow-[#0B0B0C]/20 transition hover:-translate-y-1"
                                >
                                    Start Building <ArrowRight size={17} />
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setActiveChapter("getting-started");
                                        document
                                            .getElementById("guide-chapters")
                                            ?.scrollIntoView({ behavior: "smooth" });
                                    }}
                                    className="rounded-xl border border-black/15 bg-white/80 px-6 py-4 text-sm font-bold text-[#0B0B0C] transition hover:bg-white/80"
                                >
                                    Read the Guide
                                </button>
                            </div>
                        </div>

                        <div className="relative z-10 mt-10 grid grid-cols-2 gap-3 border-t border-black/15 pt-6 sm:grid-cols-3">
                            <div>
                                <p className="text-2xl font-black text-[#0B0B0C]">14</p>
                                <p className="mt-1 text-[10px] font-semibold tracking-wider text-[#45454B]">
                                    GUIDE CHAPTERS
                                </p>
                            </div>
                            <div>
                                <p className="text-2xl font-black text-[#0B0B0C]">01</p>
                                <p className="mt-1 text-[10px] font-semibold tracking-wider text-[#45454B]">
                                    STEP-BY-STEP LEARNING
                                </p>
                            </div>
                            <div className="col-span-2 sm:col-span-1">
                                <p className="text-2xl font-black text-[#0B0B0C]">∞</p>
                                <p className="mt-1 text-[10px] font-semibold tracking-wider text-[#45454B]">
                                    LEARN AT YOUR PACE
                                </p>
                            </div>
                        </div>

                        <div className="absolute bottom-0 left-0 grid h-1 w-full grid-cols-5">
                            <div className="bg-[#0B0B0C]" />
                            <div className="bg-[#0B0B0C]" />
                            <div className="bg-[#0B0B0C]" />
                            <div className="bg-[#0B0B0C]" />
                            <div className="bg-[#0B0B0C]" />
                        </div>
                    </section>

                    {/* Search */}
                    <section className="rounded-[24px] border border-[#E4E4E7] bg-white p-5 shadow-sm sm:p-7">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <p className="text-[9px] font-black tracking-[0.2em] text-[#0B0B0C]">
                                    FIND WHAT YOU NEED
                                </p>
                                <h3 className="mt-2 text-xl font-black tracking-tight text-[#0B0B0C]">
                                    Search the User Guide
                                </h3>
                                <p className="mt-1 text-xs text-[#62626A]">
                                    Search for a feature, topic or instruction.
                                </p>
                            </div>

                            <span className="text-xs font-semibold text-[#62626A]">
                                {filteredChapters.length} chapters available
                            </span>
                        </div>

                        <div className="relative mt-5">
                            <Search
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#62626A]"
                            />
                            <input
                                type="search"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search CV, profile, education, PDF..."
                                className="h-14 w-full rounded-2xl border border-[#E4E4E7] bg-[#F4F4F5] pl-12 pr-4 text-sm text-[#0B0B0C] outline-none transition placeholder:text-[#62626A] focus:border-[#0B0B0C] focus:ring-4 focus:ring-[#0B0B0C]/10"
                            />
                        </div>
                    </section>

                    {/* Main Content */}
                    <div className="grid items-start gap-6 xl:grid-cols-[1fr_340px]">
                        {/* Chapters */}
                        <section id="guide-chapters" className="min-w-0">
                            <div className="mb-5">
                                <p className="text-[9px] font-black tracking-[0.2em] text-[#0B0B0C]">
                                    LEARN EXEDU
                                </p>
                                <h3 className="mt-2 text-2xl font-black tracking-tight text-[#0B0B0C]">
                                    Step-by-Step Instructions
                                </h3>
                                <p className="mt-2 text-sm text-[#62626A]">
                                    Select a chapter to see its complete instructions.
                                </p>
                            </div>

                            <div className="space-y-3">
                                {filteredChapters.map((chapter) => {
                                    const Icon = chapter.icon;
                                    const isOpen = activeChapter === chapter.id;

                                    return (
                                        <article
                                            key={chapter.id}
                                            className={`overflow-hidden rounded-[22px] border bg-white transition ${isOpen
                                                    ? "border-[#A1A1AA] shadow-lg shadow-[#0B0B0C]/5"
                                                    : "border-[#E4E4E7] shadow-sm hover:border-[#A1A1AA]"
                                                }`}
                                        >
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setActiveChapter(isOpen ? null : chapter.id)
                                                }
                                                aria-expanded={isOpen}
                                                className="flex w-full items-center gap-4 p-5 text-left sm:p-6"
                                            >
                                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#E4E4E7] bg-gradient-to-br from-[#F4F4F5] to-[#F4F4F5] text-[#0B0B0C]">
                                                    <Icon size={21} />
                                                </div>

                                                <div className="min-w-0 flex-1">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <span className="text-[9px] font-black tracking-widest text-[#0B0B0C]">
                                                            CHAPTER {chapter.number}
                                                        </span>
                                                    </div>

                                                    <h4 className="mt-1 text-sm font-black text-[#0B0B0C] sm:text-base">
                                                        {chapter.title}
                                                    </h4>

                                                    <p className="mt-1 text-xs leading-5 text-[#62626A]">
                                                        {chapter.description}
                                                    </p>
                                                </div>

                                                <div
                                                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${isOpen
                                                            ? "rotate-180 bg-[#0B0B0C] text-white"
                                                            : "bg-[#F4F4F5] text-[#0B0B0C]"
                                                        }`}
                                                >
                                                    <ChevronDown size={18} />
                                                </div>
                                            </button>

                                            {isOpen && (
                                                <div className="border-t border-[#E4E4E7] px-5 pb-6 pt-5 sm:px-6">
                                                    <p className="mb-5 text-[9px] font-black tracking-[0.18em] text-[#62626A]">
                                                        FOLLOW THESE STEPS
                                                    </p>

                                                    <div className="space-y-4">
                                                        {chapter.steps.map((step, index) => (
                                                            <div
                                                                key={`${chapter.id}-${index}`}
                                                                className="flex items-start gap-3"
                                                            >
                                                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F4F4F5] text-[10px] font-black text-[#0B0B0C]">
                                                                    {index + 1}
                                                                </span>
                                                                <p className="pt-1 text-xs leading-6 text-[#62626A]">
                                                                    {step}
                                                                </p>
                                                            </div>
                                                        ))}
                                                    </div>

                                                    {chapter.tip && (
                                                        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#E4E4E7] bg-[#F4F4F5] p-4">
                                                            <Lightbulb
                                                                size={18}
                                                                className="mt-0.5 shrink-0 text-[#0B0B0C]"
                                                            />
                                                            <div>
                                                                <p className="text-[9px] font-black tracking-widest text-[#0B0B0C]">
                                                                    EXEDU TIP
                                                                </p>
                                                                <p className="mt-1 text-xs leading-6 text-[#62626A]">
                                                                    {chapter.tip}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    )}

                                                    {chapter.route && chapter.action && (
                                                        <button
                                                            type="button"
                                                            onClick={() => navigate(chapter.route!)}
                                                            className="mt-5 inline-flex items-center gap-3 rounded-xl bg-[#0B0B0C] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#0B0B0C]"
                                                        >
                                                            {chapter.action}
                                                            <ArrowRight size={15} />
                                                        </button>
                                                    )}
                                                </div>
                                            )}
                                        </article>
                                    );
                                })}

                                {filteredChapters.length === 0 && (
                                    <div className="rounded-[24px] border border-dashed border-[#A1A1AA] bg-white px-6 py-14 text-center">
                                        <Search
                                            size={30}
                                            className="mx-auto text-[#A1A1AA]"
                                        />
                                        <h4 className="mt-4 font-black text-[#0B0B0C]">
                                            No matching chapters found
                                        </h4>
                                        <p className="mt-2 text-sm text-[#62626A]">
                                            Try searching with another keyword.
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => setSearch("")}
                                            className="mt-5 text-xs font-bold text-[#0B0B0C] hover:underline"
                                        >
                                            Clear Search
                                        </button>
                                    </div>
                                )}
                            </div>
                        </section>

                        {/* Sidebar Content */}
                        <aside className="space-y-5 xl:sticky xl:top-28">
                            {/* Checklist */}
                            <section className="rounded-[24px] border border-[#E4E4E7] bg-white p-6 shadow-sm">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F4F4F5] text-[#0B0B0C]">
                                        <CheckCircle2 size={21} />
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-black tracking-widest text-[#0B0B0C]">
                                            YOUR PROGRESS
                                        </p>
                                        <h3 className="mt-1 font-black text-[#0B0B0C]">
                                            CV Checklist
                                        </h3>
                                    </div>
                                </div>

                                <div className="mt-6 flex items-end justify-between">
                                    <span className="text-3xl font-black tracking-tight text-[#0B0B0C]">
                                        {progress}%
                                    </span>
                                    <span className="text-[10px] font-bold text-[#62626A]">
                                        {completedTasks.length}/{quickChecklist.length} completed
                                    </span>
                                </div>

                                <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#F0EBF6]">
                                    <div
                                        className="h-full rounded-full bg-gradient-to-r from-[#0B0B0C] to-[#0B0B0C] transition-all duration-500"
                                        style={{ width: `${progress}%` }}
                                    />
                                </div>

                                <div className="mt-6 space-y-4">
                                    {quickChecklist.map((task) => {
                                        const checked = completedTasks.includes(task);

                                        return (
                                            <label
                                                key={task}
                                                className="flex cursor-pointer items-start gap-3"
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={checked}
                                                    onChange={() => toggleTask(task)}
                                                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#0B0B0C]"
                                                />
                                                <span
                                                    className={`text-xs leading-5 ${checked
                                                            ? "text-[#62626A] line-through"
                                                            : "font-medium text-[#62626A]"
                                                        }`}
                                                >
                                                    {task}
                                                </span>
                                            </label>
                                        );
                                    })}
                                </div>

                                <p className="mt-5 border-t border-[#E4E4E7] pt-4 text-[10px] leading-5 text-[#62626A]">
                                    Your checklist progress is stored for this page session.
                                </p>
                            </section>

                            {/* Quick Links */}
                            <section className="rounded-[24px] border border-[#E4E4E7] bg-white p-6 shadow-sm">
                                <p className="text-[9px] font-black tracking-[0.18em] text-[#0B0B0C]">
                                    QUICK ACCESS
                                </p>
                                <h3 className="mt-2 text-lg font-black text-[#0B0B0C]">
                                    Explore EXEDU
                                </h3>

                                <div className="mt-5 space-y-2">
                                    {[
                                        { label: "Dashboard", route: "/dashboard" },
                                        { label: "My CVs", route: "/cvs" },
                                        { label: "Templates", route: "/templates" },
                                        { label: "My Profile", route: "/profile" },
                                        { label: "Analytics", route: "/analytics" },
                                        { label: "Settings", route: "/settings" },
                                    ].map((item) => (
                                        <button
                                            key={item.route}
                                            type="button"
                                            onClick={() => navigate(item.route)}
                                            className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-xs font-bold text-[#62626A] transition hover:bg-[#F4F4F5] hover:text-[#0B0B0C]"
                                        >
                                            {item.label}
                                            <ArrowRight size={15} />
                                        </button>
                                    ))}
                                </div>
                            </section>

                            {/* Help Card */}
                            <section className="rounded-[24px] bg-gradient-to-br from-[#0B0B0C] to-[#323236] p-6 text-white shadow-lg shadow-[#0B0B0C]/10">
                                <CircleHelp size={25} className="text-[#FFFFFF]" />

                                <h3 className="mt-4 text-lg font-black">
                                    Need a fresh start?
                                </h3>

                                <p className="mt-2 text-xs leading-6 text-white/55">
                                    Begin with a template and build your professional story
                                    step by step.
                                </p>

                                <button
                                    type="button"
                                    onClick={() => navigate("/templates")}
                                    className="mt-5 flex w-full items-center justify-center gap-3 rounded-xl bg-white px-4 py-3 text-xs font-black text-[#0B0B0C] transition hover:bg-[#F4F4F5]"
                                >
                                    Explore Templates <ArrowRight size={15} />
                                </button>
                            </section>
                        </aside>
                    </div>

                    {/* Footer */}
                    <footer className="flex flex-col items-center justify-between gap-3 border-t border-[#E4E4E7] pt-6 text-center sm:flex-row sm:text-left">
                        <p className="text-[10px] text-[#62626A]">
                            © {new Date().getFullYear()} EXEDU. All rights reserved.
                        </p>

                        <p className="text-[9px] font-black tracking-[0.18em] text-[#62626A]">
                            YOUR GUIDE TO A BETTER CV
                        </p>
                    </footer>
                </div>
            </main>
        </div>
    );
}
