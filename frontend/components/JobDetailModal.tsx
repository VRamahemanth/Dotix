"use client";

import { Dispatch, SetStateAction } from "react";

type Job = {
  id: number;
  taskName: string;
  priority: string;
  status: string;
  payload: any;
  createdAt: string;
};

type Props = {
  job: Job | null;
  setJob: Dispatch<SetStateAction<Job | null>>;
};

export default function JobDetailModal({ job, setJob }: Props) {
  if (!job) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white dark:bg-gray-900 p-6 rounded shadow-lg w-11/12 md:w-2/3 lg:w-1/2 max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">{job.taskName} Details</h2>
          <button
            onClick={() => setJob(null)}
            className="text-gray-500 hover:text-gray-800 dark:hover:text-white"
          >
            ✕
          </button>
        </div>

        <div className="mb-2">
          <strong>Priority:</strong> {job.priority}
        </div>
        <div className="mb-2">
          <strong>Status:</strong> {job.status}
        </div>
        <div className="mb-2">
          <strong>Created At:</strong>{" "}
          {new Date(job.createdAt).toLocaleString()}
        </div>

        <div className="mt-4">
          <strong>Payload:</strong>
          <pre className="bg-gray-100 dark:bg-gray-800 p-3 rounded overflow-x-auto">
            {JSON.stringify(job.payload, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}
