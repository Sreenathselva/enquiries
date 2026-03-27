import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [data, setData] = useState({});

  useEffect(() => {
    axios
      axios
  .get("http://localhost:3001/api/dashboard", {
    withCredentials: true,
  })
  .then((res) => {
    setData(res.data.data); // 👈 important change
  });
  }, []);

  return (
    <div>
      <h2>Delegates</h2>
      {data.delegates?.map((d, i) => (
        <p key={i}>{d.first_name} - {d.email}</p>
      ))}

      <h2>Sponsors</h2>
      {data.sponsors?.map((s, i) => (
        <p key={i}>{s.first_name} - {s.company}</p>
      ))}

      <h2>Agenda</h2>
      {data.agenda?.map((a, i) => (
        <p key={i}>{a.first_name} - {a.job_title}</p>
      ))}
    </div>
  );
}