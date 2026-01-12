"use client";

import { useState } from "react";

type Job = {
  id: number;
  taskName: string;
  priority: string;
  status: string;
  createdAt: string;
  payload: any;
};

type Props = {
  job: Job;
  onJobUpdate: (updatedJob: Job) => void;
};

export default function JobRow({ job, onJobUpdate }: Props) {
  const [running, setRunning] = useState(false);

  const runJob = async () => {
    setRunning(true);
    try {
      const res = await fetch(`/api/run-job/${job.id}`, { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        onJobUpdate(data); // update job in parent table
      } else {
        alert(data.message || "Failed to run job");
      }
    } catch (err) {
      console.error(err);
      alert("Error running job");
    } finally {
      setRunning(false);
    }
  };

  return (
    <tr className="border-b hover:bg-gray-100 dark:hover:bg-gray-800">
      <td className="px-4 py-2">{job.taskName}</td>
      <td className="px-4 py-2">{job.priority}</td>
      <td className="px-4 py-2 capitalize">{job.status}</td>
      <td className="px-4 py-2">{new Date(job.createdAt).toLocaleString()}</td>
      <td className="px-4 py-2">
        <button
          onClick={runJob}
          disabled={running || job.status === "running"}
          className={`px-3 py-1 rounded text-white ${
            job.status === "completed"
              ? "bg-green-500 cursor-not-allowed"
              : "bg-blue-500 hover:bg-blue-600"
          }`}
        >
          {running ? "Running..." : "Run Job"}
        </button>
      </td>
    </tr>
  );
}
