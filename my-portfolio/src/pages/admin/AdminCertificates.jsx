

import { useState, useEffect } from "react";
import { CloseIcon } from "../../components/IconComponents";
import { Toast } from "../../components/Toast";
import { ConfirmDialog } from "../../components/ConfirmDialog";

const emptyCert = {
  title: "",
  issuer: "",
  date: "",
};

const AdminCertificates = () => {
  const [form, setForm] = useState(emptyCert);
  const [file, setFile] = useState(null);
  const [certs, setCerts] = useState([]);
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

  useEffect(() => {
    const fetchCerts = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/certificates");
        const data = await res.json();
        setCerts(data);
      } catch (err) {
        console.error("Error fetching certificates", err);
        showToast("Failed to load certificates", "error");
      }
    };
    fetchCerts();
  }, []);

  const openCreateModal = () => {
    setForm(emptyCert);
    setFile(null);
    setEditingId(null);
    setIsModalOpen(true);
  };

  const openEditModal = (cert) => {
    setForm({
      title: cert.title,
      issuer: cert.issuer,
      date: cert.date,
    });
    setFile(null); // optional new image
    setEditingId(cert._id);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setForm(emptyCert);
    setFile(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.issuer || !form.date) {
      showToast("Please fill in all required fields", "warning");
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
      let imageUrl = null;

      // if new file uploaded, send to upload endpoint
      if (file) {
        const fd = new FormData();
        fd.append("image", file);

        const uploadRes = await fetch(
          "http://localhost:5000/api/certificates/upload",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${token}`,
            },
            body: fd,
          }
        );

        if (!uploadRes.ok) {
          const uploadErr = await uploadRes.json().catch(() => ({}));
          showToast(uploadErr.message || "Error uploading image", "error");
          setIsLoading(false);
          return;
        }

        const uploadData = await uploadRes.json();
        imageUrl = uploadData.imageUrl;
      }

      if (editingId) {
        // UPDATE: keep old image if no new file
        const current = certs.find((c) => c._id === editingId);
        const res = await fetch(
          `http://localhost:5000/api/certificates/${editingId}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              title: form.title,
              issuer: form.issuer,
              date: form.date,
              image: imageUrl || current.image,
            }),
          }
        );

        if (res.ok) {
          const updated = await res.json();
          setCerts((prev) =>
            prev.map((c) => (c._id === updated._id ? updated : c))
          );
          closeModal();
          showToast("Certificate updated successfully!", "success");
        } else {
          const data = await res.json().catch(() => ({}));
          showToast(data.message || "Error updating certificate", "error");
        }
      } else {
        // CREATE
        if (!imageUrl) {
          showToast("Please upload an image first", "warning");
          setIsLoading(false);
          return;
        }

        const res = await fetch("http://localhost:5000/api/certificates", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title: form.title,
            issuer: form.issuer,
            image: imageUrl,
            date: form.date,
          }),
        });

        if (res.ok) {
          const created = await res.json();
          setCerts((prev) => [created, ...prev]); // newest first
          closeModal();
          showToast("Certificate created successfully!", "success");
        } else {
          const data = await res.json().catch(() => ({}));
          showToast(data.message || "Error creating certificate", "error");
        }
      }
    } catch (err) {
      console.error("Certificate upload/save error:", err);
      showToast("Network error or server unavailable", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    showConfirm(
      "Delete Certificate",
      "Are you sure you want to delete this certificate? This action cannot be undone.",
      async () => {
        const token = localStorage.getItem("adminToken");
        if (!token) {
          showToast("Session expired. Please login again.", "error");
          setTimeout(() => window.location.href = "/admin/login", 1500);
          return;
        }

        try {
          const res = await fetch(
            `http://localhost:5000/api/certificates/${id}`,
            {
              method: "DELETE",
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          if (res.ok) {
            setCerts((prev) => prev.filter((c) => c._id !== id));
            showToast("Certificate deleted successfully!", "success");
          } else {
            const data = await res.json().catch(() => ({}));
            showToast(data.message || "Error deleting certificate", "error");
          }
        } catch (err) {
          console.error("Certificate delete error:", err);
          showToast("Error deleting certificate", "error");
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
            Certificates Management
          </h2>
          <p className="text-sm text-gray-500">
            Upload and manage certificates shown on your profile.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="w-full sm:w-auto px-4 py-2 bg-slate-900 text-white text-sm font-bold rounded-lg hover:bg-slate-800 transition-colors shadow-md"
        >
          + Add Certificate
        </button>
      </div>

      {/* table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b bg-gray-50/50">
                <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[10px]">Title</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[10px]">Issuer</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[10px]">Date</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[10px] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {certs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-gray-400 italic">
                    No certificates found. Add your first certificate using the button above.
                  </td>
                </tr>
              ) : (
                certs.map((c) => (
                  <tr key={c._id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-800">{c.title}</td>
                    <td className="px-6 py-4 text-gray-600">{c.issuer}</td>
                    <td className="px-6 py-4 text-indigo-600 font-medium">{c.date}</td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(c)}
                        className="px-3 py-1.5 text-xs font-bold rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(c._id)}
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
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-indigo-50 to-purple-50 sticky top-0">
              <h3 className="text-lg font-bold text-gray-800">
                {editingId ? "Edit Certificate" : "New Certificate"}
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
                <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Certificate Title</label>
                <input
                  type="text"
                  placeholder="e.g. Meta Front-End Developer"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all hover:border-gray-300"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Issuing Organization</label>
                <input
                  type="text"
                  placeholder="e.g. Coursera / Meta"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all hover:border-gray-300"
                  value={form.issuer}
                  onChange={(e) => setForm({ ...form, issuer: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Completion Date</label>
                <input
                  type="text"
                  placeholder="e.g. March 2025"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all hover:border-gray-300"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Certificate Image</label>
                <input
                  type="file"
                  accept="image/*"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all hover:border-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                  onChange={(e) => setFile(e.target.files[0] || null)}
                />
                <p className="text-[10px] text-gray-400 italic">Recommended: High quality JPG/PNG</p>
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
                    "Update Certificate"
                  ) : (
                    "Create Certificate"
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

export default AdminCertificates;
