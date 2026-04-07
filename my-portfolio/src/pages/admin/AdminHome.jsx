import { useEffect, useState } from "react";
import { 
  CloseIcon, 
  HomeIcon, 
  FolderIcon, 
  GradCapIcon, 
  CodeIcon, 
  ToolsIcon 
} from "../../components/IconComponents";
import { Toast } from "../../components/Toast";
import { ConfirmDialog } from "../../components/ConfirmDialog";

const emptySkill = { name: "", percent: "" };
const emptyTool = { category: "Development Tools", name: "" };
const emptyExperience = {
  title: "",
  company: "",
  duration: "",
  responsibilities: "",
};

const AdminHome = () => {
  /* ========== Skills state ========== */
  const [skills, setSkills] = useState([]);
  const [skillForm, setSkillForm] = useState(emptySkill);
  const [editingSkillId, setEditingSkillId] = useState(null);
  const [isSkillModalOpen, setIsSkillModalOpen] = useState(false);
  const [isSkillLoading, setIsSkillLoading] = useState(false);

  /* ========== Tools state ========== */
  const [tools, setTools] = useState([]);
  const [toolForm, setToolForm] = useState(emptyTool);
  const [editingToolId, setEditingToolId] = useState(null);
  const [isToolModalOpen, setIsToolModalOpen] = useState(false);
  const [isToolLoading, setIsToolLoading] = useState(false);

  /* ========== Experience state ========== */
  const [experiences, setExperiences] = useState([]);
  const [experienceForm, setExperienceForm] = useState(emptyExperience);
  const [editingExpId, setEditingExpId] = useState(null);
  const [isExpModalOpen, setIsExpModalOpen] = useState(false);
  const [isExpLoading, setIsExpLoading] = useState(false);

  /* ========== Resume state ========== */
  const [resume, setResume] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);
  const [isUploadingResume, setIsUploadingResume] = useState(false);

  /* ========== Notifications & Confirmations ========== */
  const [toast, setToast] = useState(null);
  const [confirmDialog, setConfirmDialog] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  const showConfirm = (title, message, onConfirm, isDangerous = false) => {
    setConfirmDialog({
      isOpen: true,
      title,
      message,
      onConfirm: () => {
        onConfirm();
        setConfirmDialog(prev => ({ ...prev, isOpen: false }));
      },
      onCancel: () => setConfirmDialog(prev => ({ ...prev, isOpen: false })),
      isDangerous
    });
  };

  /* ========== Fetch all initial data ========== */
  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [skillsRes, toolsRes, expsRes, resumeRes] = await Promise.all([
          fetch("http://localhost:5000/api/skills"),
          fetch("http://localhost:5000/api/tools"),
          fetch("http://localhost:5000/api/experiences"),
          fetch("http://localhost:5000/api/resume"),
        ]);
        const [skillsData, toolsData, expsData, resumeData] = await Promise.all([
          skillsRes.json().catch(() => []),
          toolsRes.json().catch(() => []),
          expsRes.json().catch(() => []),
          resumeRes.json().catch(() => null),
        ]);
        
        console.log("AdminHome Data Fetch:", { skillsData, toolsData, expsData });

        setSkills(Array.isArray(skillsData) ? skillsData : []);
        setTools(Array.isArray(toolsData) ? toolsData : []);
        setExperiences(Array.isArray(expsData) ? expsData : []);
        if (resumeData && !resumeData.message) {
          setResume(resumeData);
        }
      } catch (err) {
        console.error("Error fetching home admin data", err);
        showToast("Failed to load data", "error");
      }
    };
    fetchAll();
  }, []);

  /* ========== Skills handlers ========== */

  const openSkillModal = (skill) => {
    if (skill) {
      setSkillForm({
        name: skill.name,
        percent: skill.percent,
      });
      setEditingSkillId(skill._id);
    } else {
      setSkillForm(emptySkill);
      setEditingSkillId(null);
    }
    setIsSkillModalOpen(true);
  };

  const closeSkillModal = () => {
    setIsSkillModalOpen(false);
    setEditingSkillId(null);
    setSkillForm(emptySkill);
  };

  const handleSkillSubmit = async (e) => {
    e.preventDefault();
    if (!skillForm.name || !skillForm.percent) {
      showToast("Please fill in all fields", "warning");
      return;
    }

    const token = localStorage.getItem("adminToken");
    if (!token) {
      showToast("Session expired. Please login again.", "error");
      setTimeout(() => window.location.href = "/admin/login", 1500);
      return;
    }

    setIsSkillLoading(true);
    try {
      if (editingSkillId) {
        const res = await fetch(
          `http://localhost:5000/api/skills/${editingSkillId}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(skillForm),
          }
        );
        if (res.ok) {
          const updated = await res.json();
          setSkills((prev) =>
            prev.map((s) => (s._id === updated._id ? updated : s))
          );
          closeSkillModal();
          showToast("Skill updated successfully!", "success");
        } else {
          const data = await res.json().catch(() => ({}));
          showToast(data.message || "Error updating skill", "error");
        }
      } else {
        const res = await fetch("http://localhost:5000/api/skills", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(skillForm),
        });
        if (res.ok) {
          const created = await res.json();
          setSkills((prev) => [...prev, created]);
          closeSkillModal();
          showToast("Skill created successfully!", "success");
        } else {
          const data = await res.json().catch(() => ({}));
          showToast(data.message || "Error creating skill", "error");
        }
      }
    } catch (err) {
      console.error("Skill save/update error:", err);
      showToast("Network error or server unavailable", "error");
    } finally {
      setIsSkillLoading(false);
    }
  };

  const handleSkillDelete = async (id) => {
    showConfirm(
      "Delete Skill",
      "Are you sure you want to delete this skill? This action cannot be undone.",
      async () => {
        const token = localStorage.getItem("adminToken");
        if (!token) {
          showToast("Session expired. Please login again.", "error");
          setTimeout(() => window.location.href = "/admin/login", 1500);
          return;
        }

        try {
          const res = await fetch(`http://localhost:5000/api/skills/${id}`, {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          if (res.ok) {
            setSkills((prev) => prev.filter((s) => s._id !== id));
            showToast("Skill deleted successfully!", "success");
          } else {
            showToast("Error deleting skill", "error");
          }
        } catch (err) {
          console.error("Skill delete error:", err);
          showToast("Error deleting skill", "error");
        }
      },
      true
    );
  };

  /* ========== Tools handlers ========== */

  const openToolModal = (tool) => {
    if (tool) {
      setToolForm({ category: tool.category, name: tool.name });
      setEditingToolId(tool._id);
    } else {
      setToolForm(emptyTool);
      setEditingToolId(null);
    }
    setIsToolModalOpen(true);
  };

  const closeToolModal = () => {
    setIsToolModalOpen(false);
    setEditingToolId(null);
    setToolForm(emptyTool);
  };

  const handleToolSubmit = async (e) => {
    e.preventDefault();
    if (!toolForm.name) {
      showToast("Please enter a tool name", "warning");
      return;
    }

    const token = localStorage.getItem("adminToken");
    if (!token) {
      showToast("Session expired. Please login again.", "error");
      setTimeout(() => window.location.href = "/admin/login", 1500);
      return;
    }

    setIsToolLoading(true);
    try {
      if (editingToolId) {
        const res = await fetch(
          `http://localhost:5000/api/tools/${editingToolId}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              category: toolForm.category,
              name: toolForm.name,
            }),
          }
        );
        if (res.ok) {
          const updated = await res.json();
          setTools((prev) =>
            prev.map((t) => (t._id === updated._id ? updated : t))
          );
          closeToolModal();
          showToast("Tool updated successfully!", "success");
        } else {
          const data = await res.json().catch(() => ({}));
          showToast(data.message || "Error updating tool", "error");
        }
      } else {
        const res = await fetch("http://localhost:5000/api/tools", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            category: toolForm.category,
            name: toolForm.name,
          }),
        });
        if (res.ok) {
          const created = await res.json();
          setTools((prev) => [...prev, created]);
          closeToolModal();
          showToast("Tool created successfully!", "success");
        } else {
          const data = await res.json().catch(() => ({}));
          showToast(data.message || "Error creating tool", "error");
        }
      }
    } catch (err) {
      console.error("Tool save/update error:", err);
      showToast("Network error or server unavailable", "error");
    } finally {
      setIsToolLoading(false);
    }
  };

  const handleToolDelete = async (id) => {
    showConfirm(
      "Delete Tool",
      "Are you sure you want to delete this tool? This action cannot be undone.",
      async () => {
        const token = localStorage.getItem("adminToken");
        if (!token) {
          showToast("Session expired. Please login again.", "error");
          setTimeout(() => window.location.href = "/admin/login", 1500);
          return;
        }

        try {
          const res = await fetch(`http://localhost:5000/api/tools/${id}`, {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          if (res.ok) {
            setTools((prev) => prev.filter((t) => t._id !== id));
            showToast("Tool deleted successfully!", "success");
          } else {
            showToast("Error deleting tool", "error");
          }
        } catch (err) {
          console.error("Tool delete error:", err);
          showToast("Error deleting tool", "error");
        }
      },
      true
    );
  };

  /* ========== Experience handlers ========== */

  const openExpModal = (exp) => {
    if (exp) {
      setExperienceForm({
        title: exp.title,
        company: exp.company,
        duration: exp.duration,
        responsibilities: exp.responsibilities.join("\n"),
      });
      setEditingExpId(exp._id);
    } else {
      setExperienceForm(emptyExperience);
      setEditingExpId(null);
    }
    setIsExpModalOpen(true);
  };

  const closeExpModal = () => {
    setIsExpModalOpen(false);
    setEditingExpId(null);
    setExperienceForm(emptyExperience);
  };

  const handleExperienceSubmit = async (e) => {
    e.preventDefault();
    if (
      !experienceForm.title ||
      !experienceForm.company ||
      !experienceForm.duration
    ) {
      showToast("Please fill in all required fields", "warning");
      return;
    }

    const responsibilitiesArray = experienceForm.responsibilities
      .split("\n")
      .map((line) =>
        line
          .trim()
          .replace(/^"+|"+$/g, "")
          .replace(/,+$/g, "")
      )
      .filter(Boolean);

    const payload = {
      title: experienceForm.title,
      company: experienceForm.company,
      duration: experienceForm.duration,
      responsibilities: responsibilitiesArray,
    };

    const token = localStorage.getItem("adminToken");
    if (!token) {
      showToast("Session expired. Please login again.", "error");
      setTimeout(() => window.location.href = "/admin/login", 1500);
      return;
    }

    setIsExpLoading(true);
    try {
      if (editingExpId) {
        const res = await fetch(
          `http://localhost:5000/api/experiences/${editingExpId}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(payload),
          }
        );
        if (res.ok) {
          const updated = await res.json();
          setExperiences((prev) =>
            prev.map((e) => (e._id === updated._id ? updated : e))
          );
          closeExpModal();
          showToast("Experience updated successfully!", "success");
        } else {
          const data = await res.json().catch(() => ({}));
          showToast(data.message || "Error updating experience", "error");
        }
      } else {
        const res = await fetch("http://localhost:5000/api/experiences", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          const created = await res.json();
          setExperiences((prev) => [...prev, created]);
          closeExpModal();
          showToast("Experience created successfully!", "success");
        } else {
          const data = await res.json().catch(() => ({}));
          showToast(data.message || "Error creating experience", "error");
        }
      }
    } catch (err) {
      console.error("Experience save/update error:", err);
      showToast("Network error or server unavailable", "error");
    } finally {
      setIsExpLoading(false);
    }
  };

  const handleExperienceDelete = async (id) => {
    showConfirm(
      "Delete Experience",
      "Are you sure you want to delete this experience? This action cannot be undone.",
      async () => {
        const token = localStorage.getItem("adminToken");
        if (!token) {
          showToast("Session expired. Please login again.", "error");
          setTimeout(() => window.location.href = "/admin/login", 1500);
          return;
        }

        try {
          const res = await fetch(
            `http://localhost:5000/api/experiences/${id}`,
            {
              method: "DELETE",
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
          if (res.ok) {
            setExperiences((prev) => prev.filter((e) => e._id !== id));
            showToast("Experience deleted successfully!", "success");
          } else {
            showToast("Error deleting experience", "error");
          }
        } catch (err) {
          console.error("Experience delete error:", err);
          showToast("Error deleting experience", "error");
        }
      },
      true
    );
  };

  /* ========== Resume handlers ========== */

  const handleResumeUpload = async (e) => {
    e.preventDefault();
    if (!resumeFile) {
      showToast("Please select a file", "warning");
      return;
    }

    const token = localStorage.getItem("adminToken");
    if (!token) {
      showToast("Session expired. Please login again.", "error");
      setTimeout(() => window.location.href = "/admin/login", 1500);
      return;
    }

    const formData = new FormData();
    formData.append("resume", resumeFile);

    setIsUploadingResume(true);
    try {
      const res = await fetch("http://localhost:5000/api/resume/upload", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (res.ok) {
        const updated = await res.json();
        setResume(updated);
        setResumeFile(null);
        const input = document.getElementById("resumeInput");
        if (input) input.value = "";
        showToast("Resume uploaded successfully!", "success");
      } else {
        const error = await res.json().catch(() => ({}));
        showToast(error.message || "Error uploading resume", "error");
      }
    } catch (err) {
      console.error("Resume upload error:", err);
      showToast("Error uploading resume", "error");
    } finally {
      setIsUploadingResume(false);
    }
  };

  /* ========== Render ========== */

  return (
    <div className="p-4 sm:p-8 space-y-6 sm:space-y-8 max-w-6xl mx-auto">
      {/* Notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Confirm Dialog */}
      {confirmDialog && (
        <ConfirmDialog
          isOpen={confirmDialog.isOpen}
          title={confirmDialog.title}
          message={confirmDialog.message}
          onConfirm={confirmDialog.onConfirm}
          onCancel={confirmDialog.onCancel}
          isDangerous={confirmDialog.isDangerous}
        />
      )}
      {/* Management Sections */}
      <div className="grid grid-cols-1 gap-8">
        {/* Resume */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <FolderIcon className="w-5 h-5 text-indigo-600" />
            <h3 className="text-lg font-bold">Resume Management</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div className="p-4 rounded-lg bg-gray-50 border border-gray-100">
              <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-1">Current Resume</p>
              {resume ? (
                <div>
                  <p className="text-sm font-bold text-slate-800 truncate">{resume.originalName}</p>
                  <p className="text-[10px] text-slate-400">Uploaded {new Date(resume.uploadedAt).toLocaleDateString()}</p>
                  <a
                    href="http://localhost:5000/api/resume/download"
                    download={resume.originalName}
                    className="text-xs text-indigo-600 font-semibold hover:text-indigo-700 mt-2 inline-block"
                  >
                    📥 Download
                  </a>                </div>
              ) : (
                <p className="text-xs text-slate-400 italic">No resume uploaded</p>
              )}
            </div>
            <form onSubmit={handleResumeUpload} className="flex gap-2">
              <input
                id="resumeInput"
                type="file"
                accept=".pdf"
                className="text-xs flex-1 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                onChange={(e) => setResumeFile(e.target.files[0])}
              />
              <button
                type="submit"
                disabled={!resumeFile || isUploadingResume}
                className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-lg hover:bg-slate-800 disabled:opacity-50 transition-colors flex items-center gap-2"
              >
                {isUploadingResume ? (
                  <>
                    <span className="animate-spin">⏳</span>
                    Uploading...
                  </>
                ) : (
                  "Upload"
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Skills */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center space-x-3">
              <CodeIcon className="w-5 h-5 text-purple-600" />
              <h3 className="text-lg font-bold">Technical Skills</h3>
            </div>
            <button
              onClick={() => openSkillModal(null)}
              className="w-full sm:w-auto px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition-colors shadow-md"
            >
              + Add Skill
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b bg-gray-50/50">
                  <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[10px]">Skill</th>
                  <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[10px]">Proficiency</th>
                  <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[10px] text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {skills.length === 0 ? (
                  <tr><td colSpan={3} className="px-6 py-12 text-center text-gray-400 italic">No skills added yet</td></tr>
                ) : (
                  skills.map((s) => (
                    <tr key={s._id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4 font-bold text-slate-800">{s.name}</td>
                      <td className="px-6 py-4 text-indigo-600 font-bold">{s.percent}</td>
                      <td className="px-6 py-4 text-right space-x-2">
                        <button
                          onClick={() => openSkillModal(s)}
                          className="px-3 py-1.5 text-xs font-bold rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleSkillDelete(s._id)}
                          className="px-3 py-1.5 text-xs font-bold rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tools */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center space-x-3">
              <ToolsIcon className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-bold">Tools & Technologies</h3>
            </div>
            <button
              onClick={() => openToolModal(null)}
              className="w-full sm:w-auto px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition-colors shadow-md"
            >
              + Add Tool
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b bg-gray-50/50">
                  <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[10px]">Category</th>
                  <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[10px]">Name</th>
                  <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[10px] text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {tools.length === 0 ? (
                  <tr><td colSpan={3} className="px-6 py-12 text-center text-gray-400 italic">No tools added yet</td></tr>
                ) : (
                  tools.map((t) => (
                    <tr key={t._id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4 font-medium text-gray-600">{t.category}</td>
                      <td className="px-6 py-4 font-bold text-blue-600">{t.name}</td>
                      <td className="px-6 py-4 text-right space-x-2">
                        <button
                          onClick={() => openToolModal(t)}
                          className="px-3 py-1.5 text-xs font-bold rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleToolDelete(t._id)}
                          className="px-3 py-1.5 text-xs font-bold rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Experience */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center space-x-3">
              <GradCapIcon className="w-5 h-5 text-emerald-600" />
              <h3 className="text-lg font-bold">Experience Timeline</h3>
            </div>
            <button
              onClick={() => openExpModal(null)}
              className="w-full sm:w-auto px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition-colors shadow-md"
            >
              + Add Experience
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b bg-gray-50/50">
                  <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[10px]">Role</th>
                  <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[10px]">Organization</th>
                  <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[10px] text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {experiences.length === 0 ? (
                  <tr><td colSpan={3} className="px-6 py-12 text-center text-gray-400 italic">No experiences added yet</td></tr>
                ) : (
                  experiences.map((e) => (
                    <tr key={e._id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4 font-bold text-slate-800">{e.title}</td>
                      <td className="px-6 py-4 text-emerald-600 font-bold">{e.company}</td>
                      <td className="px-6 py-4 text-right space-x-2">
                        <button
                          onClick={() => openExpModal(e)}
                          className="px-3 py-1.5 text-xs font-bold rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleExperienceDelete(e._id)}
                          className="px-3 py-1.5 text-xs font-bold rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modals */}
      {isSkillModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-scale-in">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-indigo-50 to-purple-50">
              <h3 className="text-lg font-bold text-gray-800">{editingSkillId ? "Edit Skill" : "New Skill"}</h3>
              <button
                onClick={closeSkillModal}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-white transition-colors"
              >
                <CloseIcon />
              </button>
            </div>
            <form onSubmit={handleSkillSubmit} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Skill Name</label>
                <input
                  type="text"
                  placeholder="e.g. React.js"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  value={skillForm.name}
                  onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Proficiency (%)</label>
                <input
                  type="text"
                  placeholder="e.g. 90%"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  value={skillForm.percent}
                  onChange={(e) => setSkillForm({ ...skillForm, percent: e.target.value })}
                  required
                />
              </div>
              <div className="flex justify-end pt-4 gap-3">
                <button
                  type="button"
                  onClick={closeSkillModal}
                  className="px-4 py-2.5 bg-gray-200 text-gray-800 rounded-lg font-bold text-sm hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSkillLoading}
                  className="px-8 py-2.5 bg-slate-900 text-white rounded-lg font-bold text-sm shadow-lg shadow-gray-200 hover:bg-slate-800 disabled:opacity-50 transition-all flex items-center gap-2"
                >
                  {isSkillLoading ? (
                    <>
                      <span className="animate-spin">⏳</span>
                      Saving...
                    </>
                  ) : editingSkillId ? (
                    "Update Skill"
                  ) : (
                    "Create Skill"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isToolModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-scale-in">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-blue-50 to-cyan-50">
              <h3 className="text-lg font-bold text-gray-800">{editingToolId ? "Edit Tool" : "New Tool"}</h3>
              <button
                onClick={closeToolModal}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-white transition-colors"
              >
                <CloseIcon />
              </button>
            </div>
            <form onSubmit={handleToolSubmit} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Category</label>
                <select
                  className="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  value={toolForm.category}
                  onChange={(e) => setToolForm({ ...toolForm, category: e.target.value })}
                >
                  <option>Development Tools</option>
                  <option>Design & AI Tools</option>
                  <option>Deployment & Hosting</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Tool Name</label>
                <input
                  type="text"
                  placeholder="e.g. VS Code"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  value={toolForm.name}
                  onChange={(e) => setToolForm({ ...toolForm, name: e.target.value })}
                  required
                />
              </div>
              <div className="flex justify-end pt-4 gap-3">
                <button
                  type="button"
                  onClick={closeToolModal}
                  className="px-4 py-2.5 bg-gray-200 text-gray-800 rounded-lg font-bold text-sm hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isToolLoading}
                  className="px-8 py-2.5 bg-slate-900 text-white rounded-lg font-bold text-sm shadow-lg shadow-gray-200 hover:bg-slate-800 disabled:opacity-50 transition-all flex items-center gap-2"
                >
                  {isToolLoading ? (
                    <>
                      <span className="animate-spin">⏳</span>
                      Saving...
                    </>
                  ) : editingToolId ? (
                    "Update Tool"
                  ) : (
                    "Create Tool"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isExpModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl overflow-hidden animate-scale-in">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-emerald-50 to-teal-50 sticky top-0">
              <h3 className="text-lg font-bold text-gray-800">{editingExpId ? "Edit Experience" : "New Experience"}</h3>
              <button
                onClick={closeExpModal}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-white transition-colors"
              >
                <CloseIcon />
              </button>
            </div>
            <form onSubmit={handleExperienceSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Role / Title</label>
                  <input
                    type="text"
                    placeholder="e.g. Lead Developer"
                    className="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                    value={experienceForm.title}
                    onChange={(e) => setExperienceForm({ ...experienceForm, title: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Company / Org</label>
                  <input
                    type="text"
                    placeholder="e.g. Tech Corp"
                    className="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                    value={experienceForm.company}
                    onChange={(e) => setExperienceForm({ ...experienceForm, company: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Duration</label>
                <input
                  type="text"
                  placeholder="e.g. 2023 - Present"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                  value={experienceForm.duration}
                  onChange={(e) => setExperienceForm({ ...experienceForm, duration: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Responsibilities (one per line)</label>
                <textarea
                  placeholder="Describe your impact..."
                  className="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all min-h-[120px]"
                  value={experienceForm.responsibilities}
                  onChange={(e) => setExperienceForm({ ...experienceForm, responsibilities: e.target.value })}
                  required
                />
              </div>
              <div className="flex justify-end pt-4 gap-3">
                <button
                  type="button"
                  onClick={closeExpModal}
                  className="px-4 py-2.5 bg-gray-200 text-gray-800 rounded-lg font-bold text-sm hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isExpLoading}
                  className="px-8 py-2.5 bg-slate-900 text-white rounded-lg font-bold text-sm shadow-lg shadow-gray-200 hover:bg-slate-800 disabled:opacity-50 transition-all flex items-center gap-2"
                >
                  {isExpLoading ? (
                    <>
                      <span className="animate-spin">⏳</span>
                      Saving...
                    </>
                  ) : editingExpId ? (
                    "Update Experience"
                  ) : (
                    "Create Experience"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminHome;
