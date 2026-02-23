import { useState, useEffect } from "react";

export const useResume = () => {
  const initialState = {
    personal: {
      name: "",
      email: "",
      github: "",
      linkedin: "",
      role: "",
      summary: "",
    },
    experience: [
      {
        id: 1,
        company: "",
        role: "",
        startDate: "",
        endDate: "Present",
        desc: "",
      },
    ],
    projects: [{ id: 1, title: "", tech: "", link: "", desc: "" }],
    skills: {
      languages: "JavaScript, Java, Python",
      frameworks: "React, Node.js, Tailwind",
      tools: "Git, Docker, Varnish",
    },
  };

  const [data, setData] = useState(() => {
    const saved = localStorage.getItem("resume-data-v2.2");
    return saved ? JSON.parse(saved) : initialState;
  });

  useEffect(() => {
    localStorage.setItem("resume-data-v2.2", JSON.stringify(data));
  }, [data]);

  // --- STRICT MODE GATEKEEPER ---
  const validateAndSanitize = (field, value) => {
    // 1. Basic XSS Protection for all fields
    let clean = value.replace(/<[^>]*>?/gm, "");

    // 2. STRICT MODE: Block numbers and symbols for Name and Role
    if (field === "name" || field === "role") {
      // Remove everything except letters and spaces
      clean = clean.replace(/[^a-zA-Z\s]/g, "");
      return clean.slice(0, 40);
    }

    // 3. Allow numbers but strip HTML for others
    if (field === "summary") return clean.slice(0, 500);

    return clean;
  };

  const updatePersonal = (field, value) => {
    const safeValue = validateAndSanitize(field, value);
    setData((prev) => ({
      ...prev,
      personal: { ...prev.personal, [field]: safeValue },
    }));
  };

  const addExperience = () => {
    setData((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          id: Date.now(),
          company: "",
          role: "",
          startDate: "",
          endDate: "Present",
          desc: "",
        },
      ],
    }));
  };

  const addProject = () => {
    setData((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        { id: Date.now(), title: "", tech: "", link: "", desc: "" },
      ],
    }));
  };

  return {
    data,
    updatePersonal,
    addExperience,
    addProject,
    setData,
    validateAndSanitize,
  };
};
