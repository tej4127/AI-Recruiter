import React, { useEffect, useState } from "react";
import { getCandidatesByJob } from "../services/api";
import { useParams } from "react-router-dom";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip
} from "recharts";

function Analytics() {
  const { jobId } = useParams();
  const [data, setData] = useState([]);

  useEffect(() => {
    getCandidatesByJob(jobId).then((res) => {
      const formatted = res.map((c) => ({
        name: c.name,
        score: c.analysis?.score || 0
      }));

      setData(formatted);
    });
  }, [jobId]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Analytics</h2>

      <BarChart width={500} height={300} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="score" />
      </BarChart>
    </div>
  );
}

export default Analytics;