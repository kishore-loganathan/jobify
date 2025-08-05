import "express-async-errors";
import mongoose from "mongoose";
import Job from "../models/jobModels.js";
import { NotFoundError } from "../error/customError.js";
import { StatusCodes } from "http-status-codes";
// import mongoose from "mongoose";
import day from "dayjs";

export const updateJob = async (req, res) => {
  const { id } = req.params;

  const updatedJob = await Job.findByIdAndUpdate(id, req.body, {
    new: true,
  });

  res.status(StatusCodes.OK).json({ job: updatedJob });
};

export const deleteJob = async (req, res) => {
  const { id } = req.params;
  const removedJob = await Job.findByIdAndDelete(id);
  res.status(StatusCodes.OK).json({ job: removedJob });
};
export const createJob = async (req, res) => {
  const { company, position } = req.body;
  try {
    if (!req.user || !req.user.userId) {
      throw new Error("User not authenticated");
    }
    req.body.createdBy = new mongoose.Types.ObjectId(req.user.userId);
    console.log("User ID during job creation:", req.body.createdBy);
    const job = await Job.create(req.body);
    if (!job) {
      throw new Error("Job creation failed");
    }
    res.status(StatusCodes.CREATED).json({ job });
  } catch (error) {
    console.error("Error creating job:", error.message);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};


export const getJob = async (req, res) => {
  const { id } = req.params;
  const job = await Job.findById(id);
  res.status(StatusCodes.OK).json({ job });
};
export const getAllJobs = async (req, res) => {
  try {
    if (!req.user || !req.user.userId) {
      throw new Error("User not authenticated");
    }
    const userId = new mongoose.Types.ObjectId(req.user.userId);
    console.log("User ID during job query:", userId);
    const jobs = await Job.find({ createdBy: userId });
    if (!jobs.length) {
      return res.status(StatusCodes.OK).json({ jobs: [] }); // Return an empty array if no jobs are found
    }
    res.status(StatusCodes.OK).json({ jobs });
  } catch (error) {
    console.error("Error while getting jobs:", error.message);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};
export const showStats = async (req, res) => {
  let stats = await Job.aggregate([
    { $match: { createdBy: new mongoose.Types.ObjectId(req.user.userId) } },
    { $group: { _id: "$jobStatus", count: { $sum: 1 } } },
  ]);
  stats = stats.reduce((acc, curr) => {
    const { _id: title, count } = curr;
    acc[title] = count;
    return acc;
  }, {});

  const defaultStats = {
    pending: stats.pending || 0,
    interview: stats.interview || 0,
    declined: stats.declined || 0,
  };

  let monthlyApplications = await Job.aggregate([
    { $match: { createdBy: new mongoose.Types.ObjectId(req.user.userId) } },
    {
      $group: {
        _id: { year: { $year: "$createdAt" }, month: { $month: "$createdAt" } },
        count: { $sum: 1 },
      },
    },
    { $sort: { "_id.year": -1, "_id.month": -1 } },
    { $limit: 6 },
  ]);
  monthlyApplications = monthlyApplications
    .map((item) => {
      const {
        _id: { year, month },
        count,
      } = item;

      const date = day()
        .month(month - 1)
        .year(year)
        .format("MMM YY");
      return { date, count };
    })
    .reverse();

  res.status(StatusCodes.OK).json({ defaultStats, monthlyApplications });
};