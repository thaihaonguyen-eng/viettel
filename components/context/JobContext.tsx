    import React,{createContext, useContext} from "react";
    import { Job,JobData } from "@/app/Data/Data";
    const JobContext =createContext<Job[]>([]);
    // 2. Tạo Provider (Bộ phát sóng)
export const JobProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <JobContext.Provider value={JobData}>
      {children}
    </JobContext.Provider>
  );
};

// 3. Tạo Custom Hook (Bộ thu sóng)
export const useJobs = () => useContext(JobContext);