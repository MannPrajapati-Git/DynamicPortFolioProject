


import { useState, useEffect } from "react";
import { CloseIcon } from "../../components/IconComponents";
import { Toast } from "../../components/Toast";
import { ConfirmDialog } from "../../components/ConfirmDialog";

const emptyProject = {
  title: "",
  subtitle: "",
  description: "",
  link: "",
};

const AdminProjects = () => {
  const [form, setForm] = useState(emptyProject);
  const [projects, setProjects] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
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

  // load existing projects list
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/projects");
        const data = await res.json();
        setProjects(data);
      } catch (err) {
        console.error("Error fetching projects", err);
        showToast("Failed to load projects", "error");
      }
    };
    fetchProjects();
  }, []);

  const openCreateModal = () => {
    setForm(emptyProject);
    setEditingId(null);
    setIsModalOpen(true);
  };

  const openEditModal = (project) => {
    setForm({
      title: project.title,
      subtitle: project.subtitle,
      description: project.description,
      link: project.link,
    });
    setEditingId(project._id);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setForm(emptyProject);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.subtitle || !form.description || !form.link) {
      showToast("Please fill in all fields", "warning");
      return;
    }

    const token = localStorage.getItem("adminToken");
    if (!token) {
      showToast("Session expired. Please login again.", "error");
      setTimeout(() => window.location.href = "/admin/login", 1500);
      return;
    }

    setIsLoading(true);
    try {
      if (editingId) {
        // UPDATE
        const res = await fetch(
          `http://localhost:5000/api/projects/${editingId}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(form),
          }
        );

        if (res.ok) {
          const updated = await res.json();
          setProjects((prev) =>
            prev.map((p) => (p._id === updated._id ? updated : p))
          );
          closeModal();
          showToast("Project updated successfully!", "success");
        } else {
          const data = await res.json().catch(() => ({}));
          showToast(data.message || "Error updating project", "error");
        }
      } else {
        // CREATE
        const res = await fetch("http://localhost:5000/api/projects", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(form),
        });

        if (res.ok) {
          const created = await res.json();
          setProjects((prev) => [...prev, created]);
          closeModal();
          showToast("Project created successfully!", "success");
        } else {
          const data = await res.json().catch(() => ({}));
          showToast(data.message || "Error creating project", "error");
        }
      }
    } catch (err) {
      console.error("Project save/update error:", err);
      showToast("Network error or server unavailable", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    showConfirm(
      "Delete Project",
      "Are you sure you want to delete this project? This action cannot be undone.",
      async () => {
        const token = localStorage.getItem("adminToken");
        if (!token) {
          showToast("Session expired. Please login again.", "error");
          setTimeout(() => window.location.href = "/admin/login", 1500);
          return;
        }

        try {
          const res = await fetch(`http://localhost:5000/api/projects/${id}`, {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          if (res.ok) {
            setProjects((prev) => prev.filter((p) => p._id !== id));
            showToast("Project deleted successfully!", "success");
          } else {
            const data = await res.json().catch(() => ({}));
            showToast(data.message || "Error deleting project", "error");
          }
        } catch (err) {
          console.error("Project delete error:", err);
          showToast("Error deleting project", "error");
        }
      },
      true
    );
  };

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

      {/* header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 tracking-tight">
            Projects Management
          </h2>
          <p className="text-sm text-gray-500">
            Create, edit, and remove projects shown on your portfolio.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="w-full sm:w-auto px-4 py-2 bg-slate-900 text-white text-sm font-bold rounded-lg hover:bg-slate-800 transition-colors shadow-md"
        >
          + Add Project
        </button>
      </div>

      {/* table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b bg-gray-50/50">
                <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[10px]">Title</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[10px]">Subtitle</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[10px]">Link</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[10px] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {projects.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-gray-400 italic">
                    No projects found. Add your first project using the button above.
                  </td>
                </tr>
              ) : (
                projects.map((p) => (
                  <tr key={p._id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-800">{p.title}</td>
                    <td className="px-6 py-4 text-gray-600">{p.subtitle}</td>
                    <td className="px-6 py-4">
                      <span className="text-indigo-600 truncate block max-w-xs font-medium">
                        {p.link}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(p)}
                        className="px-3 py-1.5 text-xs font-bold rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(p._id)}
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

      {/* create / edit modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl overflow-hidden animate-scale-in">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-indigo-50 to-blue-50 sticky top-0">
              <h3 className="text-lg font-bold text-gray-800">
                {editingId ? "Edit Project" : "New Project"}
              </h3>
              <button
                type="button"
                onClick={closeModal}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-white transition-colors"
              >
                <CloseIcon />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Project Title</label>
                <input
                  type="text"
                  placeholder="e.g. Portfolio Website"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all hover:border-gray-300"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Subtitle / Stack</label>
                <input
                  type="text"
                  placeholder="e.g. MERN Stack Application"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all hover:border-gray-300"
                  value={form.subtitle}
                  onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Project Description</label>
                <textarea
                  placeholder="Tell us about the project..."
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all hover:border-gray-300 min-h-[120px]"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Project Link (URL)</label>
                <input
                  type="url"
                  placeholder="https://github.com/..."
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all hover:border-gray-300"
                  value={form.link}
                  onChange={(e) => setForm({ ...form, link: e.target.value })}
                  required
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-6 py-2 text-sm font-bold text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-6 py-2 bg-slate-900 text-white text-sm font-bold rounded-lg hover:bg-slate-800 disabled:opacity-50 transition-colors shadow-lg shadow-gray-200 flex items-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <span className="animate-spin">⏳</span>
                      Saving...
                    </>
                  ) : editingId ? (
                    "Update Project"
                  ) : (
                    "Create Project"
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

export default AdminProjects;
