
import { useState } from "react";
import {
    BookOpen,
    ChevronDown,
    CheckCircle2,
    LayoutDashboard,
    UserRound,
    Palette,
    FileText,
    GraduationCap,
    Eye,
    Download,
    Globe,
    ChartNoAxesCombined,
    Settings,
    Lightbulb,
    CircleHelp,
    Sparkles,
} from "lucide-react";

const guideSections = [
    {
        title: "Getting Started with EXEDU",
        description: "Understand the application and your workspace.",
        icon: LayoutDashboard,
        steps: [
            "Register for an EXEDU account using your name, email address and password.",
            "Log in to access your personal dashboard.",
            "Explore the dashboard to understand your CV activity and available features.",
            "Use the sidebar to navigate between different sections of EXEDU.",
        ],
    },
    {
        title: "Managing Your Profile",
        description: "Build your professional identity.",
        icon: UserRound,
        steps: [
            "Open My Profile from the application navigation.",
            "Upload a clear and professional profile photograph.",
            "Add your phone number and location.",
            "Enter your professional title, such as Frontend Developer or Software Engineer.",
            "Write a short professional summary describing your background and strengths.",
            "Add your LinkedIn and portfolio links.",
            "Click Save Changes to update your profile.",
        ],
    },
    {
        title: "Exploring CV Templates",
        description: "Choose a design that suits your career.",
        icon: Palette,
        steps: [
            "Open the Template Gallery.",
            "Explore the available CV template designs.",
            "Choose a template that matches your profession and personal style.",
            "Use the available template options when creating your CV.",
        ],
    },
    {
        title: "Creating Your CV",
        description: "Build your professional CV step by step.",
        icon: FileText,
        steps: [
            "Open the CV section or Template Gallery to start creating a CV.",
            "Choose the appropriate template and create your CV.",
            "Enter a meaningful CV title.",
            "Open the CV Builder to manage your CV information.",
            "Complete the available sections and save your information.",
        ],
    },
    {
        title: "Adding Your CV Information",
        description: "Complete the important sections of your CV.",
        icon: GraduationCap,
        steps: [
            "Education: Add your qualifications, institutions and study details.",
            "Experience: Include your work experience, responsibilities and achievements.",
            "Skills: Add technical skills, tools and professional strengths.",
            "Projects: Describe your projects, technologies and contributions.",
            "Certifications: Include relevant courses and professional certificates.",
            "Review the information you have entered before completing your CV.",
        ],
    },
    {
        title: "Previewing Your CV",
        description: "Review your CV before downloading or sharing.",
        icon: Eye,
        steps: [
            "Open your CV in the CV Builder.",
            "Check the live preview while editing your information.",
            "Review the layout, spacing, text and section order.",
            "Make corrections whenever you find missing or incorrect information.",
        ],
    },
    {
        title: "Downloading Your CV",
        description: "Export your CV as a PDF document.",
        icon: Download,
        steps: [
            "Open the CV you want to export.",
            "Review the CV preview carefully.",
            "Use the available PDF export option.",
            "Open the downloaded PDF and verify that its content and formatting are correct.",
        ],
    },
    {
        title: "Publishing and Sharing Your CV",
        description: "Make your professional profile accessible through a public link.",
        icon: Globe,
        steps: [
            "Open the CV you want to share.",
            "Use the available publish option to make the CV public.",
            "Copy the generated public CV link.",
            "Share the link with recruiters or other intended viewers.",
            "You can unpublish the CV when you no longer want it publicly accessible.",
        ],
    },
    {
        title: "Understanding Analytics",
        description: "Monitor your CV activity.",
        icon: ChartNoAxesCombined,
        steps: [
            "Open the Analytics section.",
            "Review the CV activity and view information displayed in your account.",
            "Use the available analytics to understand engagement with your published CVs.",
        ],
    },
    {
        title: "Account Settings",
        description: "Manage your EXEDU account.",
        icon: Settings,
        steps: [
            "Open Settings from the application navigation.",
            "Review the account options available to you.",
            "Update supported account preferences.",
            "Review account deletion information carefully before using any permanent account action.",
        ],
    },
];

export default function UserGuideSection() {
    const [openSection, setOpenSection] = useState<number | null>(0);
    const [completedSteps, setCompletedSteps] = useState<string[]>([]);

    const totalSteps = guideSections.reduce(
        (total, section) => total + section.steps.length,
        0
    );

    const progress = Math.round(
        (completedSteps.length / totalSteps) * 100
    );

    const toggleStep = (step: string) => {
        setCompletedSteps((previous) =>
            previous.includes(step)
                ? previous.filter((item) => item !== step)
                : [...previous, step]
        );
    };

    return (
        <section className="space-y-5">
            {/* Guide Header */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#29264B] via-[#39316E] to-[#6255E7] p-6 text-white shadow-lg sm:p-8">
                <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

                <div className="relative">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10">
                        <BookOpen size={24} />
                    </div>

                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-200">
                        EXEDU Help Center
                    </p>

                    <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                        User Guide
                    </h2>

                    <p className="mt-2 max-w-2xl text-sm leading-6 text-white/70">
                        Everything you need to know about using EXEDU.
                        Follow this guide to create, customize, download
                        and share your professional CV.
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                        <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3">
                            <p className="text-xl font-extrabold">
                                {guideSections.length}
                            </p>
                            <p className="text-[10px] text-white/65">
                                Guide chapters
                            </p>
                        </div>

                        <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3">
                            <p className="text-xl font-extrabold">
                                {completedSteps.length}/{totalSteps}
                            </p>
                            <p className="text-[10px] text-white/65">
                                Steps completed
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Learning Progress */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center justify-between gap-3">
                    <div>
                        <h3 className="text-sm font-extrabold text-[#17182B]">
                            Your learning progress
                        </h3>
                        <p className="mt-1 text-xs text-gray-500">
                            Mark each instruction as you complete it.
                        </p>
                    </div>

                    <span className="text-lg font-extrabold text-[#6255E7]">
                        {progress}%
                    </span>
                </div>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-gray-100">
                    <div
                        className="h-full rounded-full bg-[#6255E7] transition-all duration-300"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                <p className="mt-2 text-[10px] text-gray-400">
                    {completedSteps.length === totalSteps
                        ? "Excellent! You have completed the guide."
                        : `${totalSteps - completedSteps.length} steps remaining`}
                </p>
            </div>

            {/* Guide Chapters */}
            <div className="space-y-3">
                {guideSections.map((section, index) => {
                    const Icon = section.icon;
                    const isOpen = openSection === index;

                    const sectionCompleted = section.steps.filter((step) =>
                        completedSteps.includes(step)
                    ).length;

                    return (
                        <div
                            key={section.title}
                            className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:border-violet-200"
                        >
                            <button
                                type="button"
                                onClick={() =>
                                    setOpenSection(isOpen ? null : index)
                                }
                                className="flex w-full items-center gap-4 p-5 text-left sm:p-6"
                                aria-expanded={isOpen}
                            >
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-[#6255E7]">
                                    <Icon size={20} />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="text-[10px] font-bold text-[#6255E7]">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <h3 className="text-sm font-extrabold text-[#17182B]">
                                            {section.title}
                                        </h3>
                                    </div>

                                    <p className="mt-1 text-xs text-gray-500">
                                        {section.description}
                                    </p>

                                    <p className="mt-2 text-[10px] font-semibold text-gray-400">
                                        {sectionCompleted}/{section.steps.length} steps completed
                                    </p>
                                </div>

                                <ChevronDown
                                    size={19}
                                    className={`shrink-0 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            {isOpen && (
                                <div className="border-t border-gray-100 bg-gray-50/70 px-5 py-5 sm:px-6">
                                    <div className="space-y-4">
                                        {section.steps.map((step, stepIndex) => {
                                            const isCompleted = completedSteps.includes(step);

                                            return (
                                                <label
                                                    key={step}
                                                    className="flex cursor-pointer items-start gap-3"
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={isCompleted}
                                                        onChange={() => toggleStep(step)}
                                                        className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#6255E7]"
                                                    />

                                                    <span
                                                        className={`text-xs leading-6 ${isCompleted
                                                                ? "text-gray-400 line-through"
                                                                : "text-gray-600"
                                                            }`}
                                                    >
                                                        <span className="mr-2 font-bold text-[#6255E7]">
                                                            {stepIndex + 1}.
                                                        </span>
                                                        {step}
                                                    </span>

                                                    {isCompleted && (
                                                        <CheckCircle2
                                                            size={15}
                                                            className="mt-1 shrink-0 text-emerald-500"
                                                        />
                                                    )}
                                                </label>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Helpful Tips */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 sm:p-6">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                        <Lightbulb size={20} />
                    </div>

                    <h3 className="text-sm font-extrabold text-[#17182B]">
                        Helpful Tips
                    </h3>
                </div>

                <ul className="mt-4 space-y-3 text-xs leading-6 text-gray-600">
                    <li>• Keep your profile information accurate and up to date.</li>
                    <li>• Use clear, professional language in your CV.</li>
                    <li>• Include relevant projects and skills to highlight your abilities.</li>
                    <li>• Review your CV before downloading or publishing it.</li>
                    <li>• Only publish information you are comfortable sharing publicly.</li>
                </ul>
            </div>

            {/* Help Footer */}
            <div className="flex items-start gap-3 rounded-2xl border border-violet-100 bg-violet-50/60 p-5">
                <CircleHelp
                    size={20}
                    className="mt-0.5 shrink-0 text-[#6255E7]"
                />

                <div>
                    <h3 className="text-sm font-extrabold text-[#17182B]">
                        Need help?
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-gray-600">
                        If you encounter a problem while using EXEDU,
                        review the relevant guide chapter and check that
                        you have completed all the required steps.
                    </p>
                </div>
            </div>
        </section>
    );
}
