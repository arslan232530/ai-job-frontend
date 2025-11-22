"use client";
import React, { useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Briefcase, Building2, ChevronDown, Crown, Search } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "./ui/dropdown-menu";
import { JobFilters } from "@/app/types/job";

// type JobType = "Full-time" | "Part-time" | "Contract" | null;
// type WorkplaceType = "Remote" | "Hybrid" | "On-site" | null;
// type SenorityLevel =
//   | "Entry Level"
//   | "Mid Level"
//   | "Senior"
//   | "Manager"
//   | "Director"
//   | "Executive"
//   | null;

type JobSearchProp = {
  onChangeFilters: (filters: JobFilters) => void;
};

export const JobSearch = ({ onChangeFilters }: JobSearchProp) => {
  const [jobTitle, setJobTitle] = useState<string>("");
  const [selectedJobType, setSelectedJobType] =
    useState<JobFilters["jobType"]>(null);
  const [selectedJobWorkPlace, setSelectedJobWorkPlace] =
    useState<JobFilters["workPlace"]>(null);
  const [selectedSenority, setSelectedSenority] =
    useState<JobFilters["seniority"]>(null);

  const handleJobTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setJobTitle(e.target.value);
  };

  const updateFilters = (newFilters?: Partial<JobFilters>) => {
    const filters: JobFilters = {
      search: newFilters?.search ?? jobTitle,
      jobType: newFilters?.jobType ?? selectedJobType,
      workPlace: newFilters?.workPlace ?? selectedJobWorkPlace,
      seniority: newFilters?.seniority ?? selectedSenority,
    };
    onChangeFilters(filters);
  };

  const handleSearch = () => {
    updateFilters({ search: jobTitle });
  };

  // Reset everything
  const clearAll = () => {
    setJobTitle("");
    setSelectedJobType(null);
    setSelectedJobWorkPlace(null);
    setSelectedSenority(null);
    onChangeFilters({
      search: "",
      jobType: null,
      workPlace: null,
      seniority: null,
    });
  };

  const activeFilters = [
    jobTitle ? { label: `Title: ${jobTitle}`, key: "search" } : null,
    selectedJobType
      ? { label: `Type: ${selectedJobType}`, key: "jobType" }
      : null,
    selectedJobWorkPlace
      ? { label: `Workplace: ${selectedJobWorkPlace}`, key: "workPlace" }
      : null,
    selectedSenority
      ? { label: `Seniority:${selectedSenority}`, key: "seniority" }
      : null,
  ].filter(Boolean) as { label: string; key: keyof JobFilters }[];

  return (
    <div className="flex items-center justify-center py-4">
      <div suppressHydrationWarning
        className="w-full py-4 max-w-5xl rounded-2xl border border-gray-200
    bg-white p-2 shadow-sm transition-all ease-in-out hover:border-blue-500"
      >
        <div className="rounded-2xl bg-[#F8FAFC] p-6 md:p-8">
          {/* Main Search Bar Item */}
          <div suppressHydrationWarning
            className="mb-6 flex items-center space-x-2 rounded-full border border-gray-200 bg-white p-1 shadow-sm 
          transition-all duration-200 ease-in-out focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500"
          >
            <Input
              className="grow rounded-full border-none px-4 py-3 text-lg
        focus-visible:ring-0 focus-visible:ring-offset-0"
              onChange={handleJobTitleChange}
              onKeyUp={(e: React.KeyboardEvent<HTMLInputElement>) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
              placeholder="Search by job title"
              type="text"
              value={jobTitle}
            />
            <Button
              aria-label="Search"
              className="rounded-full bg-blue-600 p-2 text-white transition-colors
            duration-200 hover:bg-blue-500"
              onClick={handleSearch}
            >
              <Search className="h-6 w-6" />
            </Button>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3">
            {/* Job Type Filter */}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  className="flex items-center gap-2 rounded-full px-4 py-2
                text-gray-700 transition-colors duration-200 hover:bg-gray-50"
                  variant="outline"
                >
                  <Briefcase className="h-4 w-4 text-gray-500" />
                  {selectedJobType || "Job type"}
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48">
                <DropdownMenuLabel>Job Type</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {["Full-time", "Part-time", "Contract"].map((type) => (
                  <DropdownMenuItem
                    key={type}
                    onClick={() => {
                      updateFilters({ jobType: type });
                      setSelectedJobType(type);
                    }}
                  >
                    {type}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Workplace Filter */}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  className="flex items-center gap-2 rounded-full px-4 py-2
                text-gray-700 transition-colors duration-200 hover:bg-gray-50"
                  variant="outline"
                >
                  <Building2 className="h-4 w-4 text-gray-500" />
                  {selectedJobWorkPlace || "Work Place"}
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48">
                <DropdownMenuLabel>Work Place</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {["Remote", "Hybrid", "On-site"].map((type) => (
                  <DropdownMenuItem
                    key={type}
                    onClick={() => {
                      updateFilters({ workPlace: type });
                      setSelectedJobWorkPlace(type);
                    }}
                  >
                    {type}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Senority Filter */}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  className="flex items-center gap-2 rounded-full px-4 py-2
                text-gray-700 transition-colors duration-200 hover:bg-gray-50"
                  variant="outline"
                >
                  <Crown className="h-4 w-4 text-gray-500" />
                  {selectedSenority || "Senority Level"}
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48">
                <DropdownMenuLabel>Senority Level</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {[
                  "Entry Level",
                  "Mid Level",
                  "Senior",
                  "Manager",
                  "Director",
                  "Executive",
                ].map((type) => (
                  <DropdownMenuItem
                    key={type}
                    onClick={() => {
                      updateFilters({ seniority: type });
                      setSelectedSenority(type);
                    }}
                  >
                    {type}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Clear All Button*/}

            {(jobTitle ||
              selectedJobType ||
              selectedJobWorkPlace ||
              selectedSenority) && (
              <Button
                className="rounded-full border-red-300 text-red-600 
                hover:bg-red-50"
                variant={"outline"}
                onClick={() => {
                  clearAll();
                }}
              >
                Clear All
              </Button>
            )}
          </div>
          {/* active filters */}
          {activeFilters.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {activeFilters.map((filter) => (
                <span
                  key={filter.key}
                  className="flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1
                text-blue-700 text-sm"
                >
                  {filter.label}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
