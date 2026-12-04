import { createContext, useContext, useState } from "react";
import {
  initialStakeholders,
  initialEngagements,
  initialPlans,
  initialAudit,
} from "../data/initialData.js";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [stakeholders, setStakeholders] = useState(initialStakeholders);
  const [engagements, setEngagements] = useState(initialEngagements);
  const [plans, setPlans] = useState(initialPlans);
  const [audit, setAudit] = useState(initialAudit);

  const login = (role) => setUser({ role });
  const logout = () => setUser(null);

  const addStakeholder = (data) =>
    setStakeholders((list) => {
      const next = Math.max(...list.map((s) => Number(s.id.slice(2)))) + 1;
      return [...list, { ...data, id: `S-${String(next).padStart(3, "0")}` }];
    });

  const updateStakeholder = (id, changes) =>
    setStakeholders((list) => list.map((s) => (s.id === id ? { ...s, ...changes } : s)));

  const addEngagement = (data) =>
    setEngagements((list) => [{ ...data, id: Date.now() }, ...list]);

  const addPlan = (data) =>
    setPlans((list) => {
      const next = Math.max(...list.map((p) => Number(p.id.slice(2)))) + 1;
      return [
        ...list,
        { ...data, id: `P-${next}`, lead: data.lead || "Unassigned", approval: "Pending", progress: "Planned" },
      ];
    });

  const decidePlan = (planId, decision, comment) => {
    const plan = plans.find((p) => p.id === planId);
    if (!plan) return;
    setPlans((list) => list.map((p) => (p.id === planId ? { ...p, approval: decision } : p)));
    setAudit((list) => [
      {
        id: Date.now(),
        date: new Date().toISOString().slice(0, 10),
        planId,
        planTitle: plan.title,
        action: decision,
        by: "Admin",
        comment,
      },
      ...list,
    ]);
  };

  const value = {
    user, login, logout,
    stakeholders, addStakeholder, updateStakeholder,
    engagements, addEngagement,
    plans, addPlan, decidePlan,
    audit,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
