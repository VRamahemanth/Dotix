"use client";

import { useEffect, useState } from "react";
import JobRow from "@/components/JobRow";
import JobDetailModal from "@/components/JobDetailModal";

type Job = {
  id: number;
  taskName: string;
  priority: string;
  status: string;
  createdAt: string;
  payload: any;
};

export default function DashboardPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const fetchJobs = async () => {
    try {
      const res = await fetch("/api/jobs");
      const data = await res.json();
      setJobs(data);
    } catch (err) {
      console.error(err);
      alert("Error fetching jobs");
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleJobUpdate = (updatedJob: Job) => {
    setJobs((prev) =>
      prev.map((job) => (job.id === updatedJob.id ? updatedJob : job))
    );
  };

  const filteredJobs = jobs.filter(
    (job) =>
      (statusFilter ? job.status === statusFilter : true) &&
      (priorityFilter ? job.priority === priorityFilter : true)
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Job Scheduler Dashboard</h1>

      <div className="flex gap-4 mb-4">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="running">Running</option>
          <option value="completed">Completed</option>
        </select>

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All Priority</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-200 dark:bg-gray-700">
            <th className="px-4 py-2">Task Name</th>
            <th className="px-4 py-2">Priority</th>
            <th className="px-4 py-2">Status</th>
            <th className="px-4 py-2">Created At</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredJobs.map((job) => (
            <tr
              key={job.id}
              className="border-b hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
              onClick={() => setSelectedJob(job)}
            >
              <td className="px-4 py-2">{job.taskName}</td>
              <td className="px-4 py-2">{job.priority}</td>
              <td className="px-4 py-2 capitalize">{job.status}</td>
              <td className="px-4 py-2">
                {new Date(job.createdAt).toLocaleString()}
              </td>
              <td className="px-4 py-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation(); // prevent opening modal
                    fetch(`/api/run-job/${job.id}`, { method: "POST" })
                      .then((res) => res.json())
                      .then((updatedJob) => handleJobUpdate(updatedJob));
                  }}
                  className={`px-3 py-1 rounded text-white ${
                    job.status === "completed"
                      ? "bg-green-500 cursor-not-allowed"
                      : "bg-blue-500 hover:bg-blue-600"
                  }`}
                  disabled={job.status === "running" || job.status === "completed"}
                >
                  Run Job
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Job Detail Modal */}
      {selectedJob && (
        <JobDetailModal job={selectedJob} setJob={setSelectedJob} />
      )}
    </div>
  );
}
