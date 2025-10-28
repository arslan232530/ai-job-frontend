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

type JobType = "Full-time" | "Part-time" | "Contract" | null;
type WorkplaceType = "Remote" | "Hybrid" | "On-site" | null;
type SenorityLevel =
  | "Entry Level"
  | "Mid Level"
  | "Senior"
  | "Manager"
  | "Director"
  | "Executive"
  | null;
export const JobSearch = () => {
  const [jobTitle, setJobTitle] = useState<string>("");
  const [selectedJobType, setSelectedJobType] = useState<JobType>(null);
  const [selectedJobWorkPlace, setSelectedJobWorkPlace] =
    useState<WorkplaceType>(null);
  const [selectedSenority, setSelectedSenority] = useState<SenorityLevel>(null);

  const handleJobTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setJobTitle(e.target.value);
  };

  const handleSearch = () => {};

  return (
    <div className="flex items-center justify-center py-4">
      <div
        className="w-full py-4 max-w-5xl rounded-2xl border border-gray-200
    bg-white p-2 shadow-sm transition-all ease-in-out hover:border-blue-500"
      >
        <div className="rounded-2xl bg[#F8FAFC] p-6 md:p-8">
          {/* Main Search Bar Item */}
          <div
            className="mb-6 flex items-center space-x-2 rounded-full border 
          border-gray-200 bg-white p-1 shadow-sm transition-all duration-200 
          ease-in-out focus-within:border-blue-500 focus-within:ring-1 
          focus-within:ring-blue-500"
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
                <DropdownMenuItem
                  onClick={() => setSelectedJobType("Full-time")}
                >
                  Full Time
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setSelectedJobType("Part-time")}
                >
                  Part Time
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setSelectedJobType("Contract")}
                >
                  Contract
                </DropdownMenuItem>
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
                <DropdownMenuItem
                  onClick={() => setSelectedJobWorkPlace("Remote")}
                >
                  Remote
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setSelectedJobWorkPlace("Hybrid")}
                >
                  Hybrid
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setSelectedJobWorkPlace("On-site")}
                >
                  On-Site
                </DropdownMenuItem>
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
                <DropdownMenuItem
                  onClick={() => setSelectedSenority("Entry Level")}
                >
                  Entry Level
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setSelectedSenority("Mid Level")}
                >
                  Mid Level
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedSenority("Senior")}>
                  Senior
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setSelectedSenority("Manager")}
                >
                  Manager
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setSelectedSenority("Director")}
                >
                  Director
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setSelectedSenority("Executive")}
                >
                  Executive
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </div>
  );
};
