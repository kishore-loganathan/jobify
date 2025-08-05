import React from "react";
import { toast } from "react-toastify";
import customFetch from "../utils/customFetch";
// import { redirect } from "react-router-dom";
import { useLoaderData } from "react-router-dom";
import  Searchjob from "../components/Searchjob";
import  Findjobs  from "../components/Findjobs";

import { createContext,useContext } from "react";
export const loader = async ({ request }) => {
  try {
    const { data } = await customFetch.get('/jobs');
    return {
      data,
    };
  } catch (error) {
    toast.error(error?.response?.data?.msg);
    return error;
  }
};
const AllJobsContext = createContext();

const AllJobs = () => {
  const { data } = useLoaderData();

  return (
    <AllJobsContext.Provider value={{ data }}>
      <Findjobs />
    </AllJobsContext.Provider>
  );
};
export const useAllJobsContext = () => {
  return useContext(AllJobsContext);
};
export default AllJobs;
