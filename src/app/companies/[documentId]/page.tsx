
import CompanyOverviewPage from "@/components/CompanyOverviewPage";

const CompanyPage = () => {
  const exampleCompanyData = {
    id: "comp_001",
    companyLogoUrl: "https://placehold.co/56x56/0047AB/FFFFFF/?text=G",
    companyName: "NextTech Solutions",
    totalJobs: 5,
    overviewContent: {
      about: [
        "NextTech Solutions is a fast-growing software development company focused on building scalable web and mobile applications.",
        "We partner with clients worldwide to create technology-driven products that solve real-world challenges.",
        "Our team is made up of engineers, designers, and product experts who value innovation, collaboration, and clean code.",
        "We believe in fostering a positive, learning-oriented environment that empowers people to do their best work.",
      ],
    },
    jobs: [
      {
        id: "job_001",
        timePosted: "3 hours ago",
        tags: ["On-site - Seattle, WA"],
        companyLogoUrl: "https://placehold.co/64x64?text=NT",
        jobTitle: "Frontend Developer",
        companyName: "NextTech Solutions",
        salaryRange: "$75,000 - $95,000 / year",
        isQuickApply: true,
        isRemote: false,
        location: "Seattle, WA",
        jobType: "Full-time",
      },
      {
        id: "job_002",
        timePosted: "1 day ago",
        tags: ["Remote"],
        companyLogoUrl: "https://placehold.co/64x64?text=NT",
        jobTitle: "Backend Engineer (Node.js)",
        companyName: "NextTech Solutions",
        salaryRange: "$85,000 - $105,000 / year",
        isQuickApply: true,
        isRemote: true,
        location: "Remote",
        jobType: "Full-time",
      },
      {
        id: "job_003",
        timePosted: "2 days ago",
        tags: ["Hybrid - Austin, TX"],
        companyLogoUrl: "https://placehold.co/64x64?text=NT",
        jobTitle: "UI/UX Designer",
        companyName: "NextTech Solutions",
        salaryRange: "$65,000 - $85,000 / year",
        isQuickApply: false,
        isRemote: false,
        location: "Austin, TX",
        jobType: "Contract",
      },
      {
        id: "job_004",
        timePosted: "5 days ago",
        tags: ["Remote"],
        companyLogoUrl: "https://placehold.co/64x64?text=NT",
        jobTitle: "DevOps Engineer",
        companyName: "NextTech Solutions",
        salaryRange: "$90,000 - $115,000 / year",
        isQuickApply: true,
        isRemote: true,
        location: "Remote",
        jobType: "Full-time",
      },
      {
        id: "job_005",
        timePosted: "1 week ago",
        tags: ["On-site - Seattle, WA"],
        companyLogoUrl: "https://placehold.co/64x64?text=NT",
        jobTitle: "Product Manager",
        companyName: "NextTech Solutions",
        salaryRange: "$100,000 - $130,000 / year",
        isQuickApply: false,
        isRemote: false,
        location: "Seattle, WA",
        jobType: "Full-time",
      },
    ],
    sidebarDetails: {
      companyWebsite: "https://nexttechsolutions.com",
    },
  };

  return <CompanyOverviewPage {...exampleCompanyData} />;
};

export default CompanyPage;
