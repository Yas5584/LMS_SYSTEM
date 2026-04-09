import { useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  const [orgName, setOrgName] = useState("");

  const createOrg = async () => {
    await api.post("org/create/", {
      name: orgName,
    });

    alert("Organization Created");
  };

  const selectOrg = () => {
    const orgId = prompt("Enter Org ID");
    localStorage.setItem("org_id", orgId);
    alert("Org selected");
  };

  return (
    <div>
      <h2>Dashboard</h2>

      <input
        placeholder="Organization Name"
        onChange={(e) => setOrgName(e.target.value)}
      />
      <button onClick={createOrg}>Create Organization</button>

      <hr />

      <button onClick={selectOrg}>Select Organization</button>
    </div>
  );
}