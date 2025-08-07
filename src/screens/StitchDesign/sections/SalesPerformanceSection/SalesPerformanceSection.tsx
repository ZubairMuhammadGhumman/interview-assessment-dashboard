import { SearchIcon } from "lucide-react";
import React from "react";
import { Avatar, AvatarImage } from "../../../../components/ui/avatar";
import { Input } from "../../../../components/ui/input";
import { Button } from "../../../../components/ui/button";

export const SalesPerformanceSection = (): JSX.Element => {
  return (
    <header className="flex items-center justify-between px-4 sm:px-6 lg:px-10 py-3 border-b border-[#e5e8ea] w-full bg-white">
      <div className="flex items-center gap-4">
        <div className="flex flex-col items-start">
          <h1 className="font-bold text-lg text-[#0c141c] font-['Inter',Helvetica] leading-[23px] whitespace-nowrap">
            Test Task
          </h1>
        </div>
      </div>

      <div className="flex items-center justify-end gap-4 sm:gap-6 lg:gap-8 flex-1">
        <div className="relative min-w-32 sm:min-w-40 max-w-64 hidden sm:block">
          <div className="flex items-center w-full rounded-xl overflow-hidden">
            <div className="absolute left-2 top-1/2 transform -translate-y-1/2 text-[#4c7299]">
              <SearchIcon size={18} />
            </div>
            <Input
              className="pl-8 pr-4 py-2 bg-[#e8edf2] text-[#4c7299] font-['Inter',Helvetica] rounded-xl border-none focus:ring-2 focus:ring-[#4c7299] focus:ring-opacity-50"
              placeholder="Search"
            />
          </div>
        </div>

        <div className="flex items-center">
          <Button variant="ghost" size="icon" className="mr-2 sm:mr-4 text-gray-600 hover:text-[#4c7299] hover:bg-[#f0f4f8]">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 22C13.1 22 14 21.1 14 20H10C10 21.1 10.9 22 12 22ZM18 16V11C18 7.93 16.36 5.36 13.5 4.68V4C13.5 3.17 12.83 2.5 12 2.5C11.17 2.5 10.5 3.17 10.5 4V4.68C7.63 5.36 6 7.92 6 11V16L4 18V19H20V18L18 16Z"
                fill="currentColor"
              />
            </svg>
          </Button>

          <Avatar className="h-10 w-10 rounded-[20px]">
            <AvatarImage src="/depth-4--frame-2.png" alt="User profile" />
          </Avatar>
        </div>
      </div>
    </header>
  );
};
