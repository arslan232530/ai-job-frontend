"use client";
import { useCompany } from "@/app/hooks/queries/useCompany";
import { Company } from "@/app/types/company";
import { CompanyOverviewPage } from "@/components/CompanyOverviewPage";
import { Skeleton } from "@/components/ui/skeleton";
import moment from "moment";
import { useParams } from "next/navigation";

const CompanyPage = () => {
  const { documentId } = useParams();

  const { data, isLoading, error } = useCompany(documentId as string);

  if (isLoading) {
    return (
      <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Main Skelton */}
        <Skeleton
          className="mx-auto h-full w-full rounded-xl border border-gray-200 
      p-6 shadow-md md:p-8 lg:col-span-2"
        />
        {/* Sidebar Skelton */}
        <div className="flex flex-col gap-8 lg:col-span-1">
          <Skeleton
            className="mx-auto h-full w-full rounded-xl border 
        border-gray-200 p-6 shadow-md"
          />
          <Skeleton
            className="mx-auto h-full w-full rounded-xl border 
        border-gray-200 p-6 shadow-md"
          />
        </div>
      </div>
    );
  }

  if (error) {
    return <p className="mx-auto max-w-xl px-4 py-8">Error loading Jobs</p>;
  }

  const company = (data as any)?.data as Company;

  console.log({ company });

  const exampleCompanyData = {
    documentId: company.documentId,
    id: company.id,
    companyLogoUrl: company?.logo
      ? process.env.NEXT_PUBLIC_API_URL + company.logo.url
      : "https://placehold.co/56x56/0047AB/FFFFFF/?text=Logo",
    companyName: company.companyName,
    totalJobs: company.jobs.length,
    overviewContent: {
      about: company?.about?.map((item) => item.text) || [],
    },
    jobs: company.jobs.map((job) => ({
      id: job.id,
      documentId: job.documentId,
      timePosted: moment(job.createdAt).fromNow(),
      tags: [`${job.workPlace}-${job.senority}`],
      companyLogoUrl: company?.logo
        ? process.env.NEXT_PUBLIC_API_URL + company.logo.url
        : "https://placehold.co/56x56/0047AB/FFFFFF/?text=Logo",
      jobTitle: job.jobTitle,
      companyName: company.companyName,
      salaryRange: job.salaryRange,
      isRemote: job.workPlace === "Remote",
      location: job.workPlace,
      jobType: job.jobType,
    })),
    sidebarDetails: {
      companyWebsite: company.companyWebsite,
    },
  };

  return <CompanyOverviewPage {...exampleCompanyData} />;
};

export default CompanyPage;
