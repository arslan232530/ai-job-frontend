"use client";

import { Clock, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type JobCardProp = {
  timePosted: string;
  tags: string[];
  companyLogoUrl: string;
  jobTitle: string;
  companyName: string;
  salaryRange: string;
  isRemote: boolean;
  jobType: string;
  documentId: string;
};

export const JobCard = ({
  timePosted,
  tags,
  companyLogoUrl,
  jobTitle,
  companyName,
  salaryRange,
  isRemote,
  jobType,
  documentId,
}: JobCardProp) => {
  return (
    <Link
      className="mx-auto flex w-full max-w-5xl cursor-pointer flex-col
  gap-4 rounded-xl border border-gray-200 bg-white p-6 shadow-md
  transition-all ease-in-out hover:border-blue-500"
      href={`/jobs/${documentId}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <span className="font-medium text-grey 500 text-sm">
            {timePosted}
          </span>
          <div className="flex flex-wrap gap-2">
            {tags?.map((tag, index) => {
              return (
                <span
                  className="rounded-full bg-purple-100 px-2.5 py-0.5 font-semibold
              text-purple-700 text-xs"
                  key={tag || index}
                >
                  {tag}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/*Middle Section */}
      <div className="flex flex-col items-start gap-4 md:flex-row md:items-center">
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden 
        rounded-lg bg-red-500"
        >
          {companyLogoUrl ? (
            <Image
              alt={`${companyName} logo`}
              className="h-full w-full object-cover"
              height={56}
              src={companyLogoUrl}
              unoptimized
              width={56}
            />
          ) : (
            <span className="font-bold text-white text-xl">
              {companyName.charAt(0)}
            </span>
          )}
        </div>
        <div className="grow">
          <h3 className="font-semibold text-gray-900 text-lg">{jobTitle}</h3>
          <p className="text-gray-600 text-sm">{companyName}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="font-bold text-gray-800 text-lg">{salaryRange}</p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-gray-600 text-sm">
        {isRemote && (
          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4 text-green-500" /> <span>Remote</span>
          </div>
        )}
        <div className="flex items-center gap-1">
          <Clock className="h-4 w-4 text-gray-500" />
          <span>{jobType}</span>
        </div>
      </div>
    </Link>
  );
};
