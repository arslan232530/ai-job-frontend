import  JobDetailsPage  from "@/components/JobDetailsPage";

 const JobDetails = () => {
  const exampleJobDetails = {
    companyLogoUrl: "https://placehold.co/64x64/0047AB/FFFFFF/?text=G", // placeholder company logo
    jobTitle: "Frontend Developer",
    companyName: "Hireloom Technologies",
    salaryRange: "$70,000 - $90,000 / year",
    jobAttributes: { isRemote: true, jobType: "Full-time" },
    benefits: [
      "Health, dental, and vision insurance",
      "401(k) with company match",
      "Flexible working hours",
      "Professional development budget",
    ],
    aboutRole: [
      "As a Frontend Developer at Hireloom Technologies, you'll collaborate with cross-functional teams to build and maintain modern, responsive web applications.",
      "You'll be responsible for implementing UI components, improving performance, and ensuring high-quality user experiences using React and TypeScript.",
    ],
    whatWeDo: [
      "We specialize in building scalable job-matching platforms.",
      "Our mission is to connect top talent with the best opportunities.",
      "We value innovation, teamwork, and continuous learning.",
      "Our team operates in a remote-first environment.",
      "We aim to create a culture of transparency and growth.",
    ],
    waysToWork: [
      "Fully remote within your time zone",
      "Flexible 40-hour workweek with optional 4-day schedule",
    ],
    sidebarDetails: {
      tag: "Mid Level",
      workPlace: "Remote",
      jobType: "Full-time",
      pay: "$70k–$90k / year",
      publishedDate: "2 days ago",
      companyWebsite: "https://hireloom.com",
    },
  };

  return <JobDetailsPage {...exampleJobDetails} />;
};

export default JobDetails;
