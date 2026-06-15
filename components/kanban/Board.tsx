"use client";

import { useState, useEffect } from "react";
import { DragDropContext, type DropResult } from "@hello-pangea/dnd";
import StageColumn from "./StageColumn";
import { createClient } from "@/lib/supabase-client";

interface Application {
  id: string;
  company: string;
  position: string;
  job_url?: string | null;
  applied_at?: string | null;
  follow_up_at?: string | null;
  notes?: string | null;
  salary_expectation?: number | null;
  stage: string;
}

const STAGES = [
  { id: "saved", label: "Kaydedildi", color: "bg-gray-100 text-gray-700", dot: "bg-gray-400" },
  { id: "applied", label: "Başvuruldu", color: "bg-blue-50 text-blue-700", dot: "bg-blue-500" },
  { id: "interview", label: "Mülakat", color: "bg-yellow-50 text-yellow-700", dot: "bg-yellow-500" },
  { id: "offer", label: "Teklif", color: "bg-emerald-50 text-emerald-700", dot: "bg-emerald-500" },
  { id: "rejected", label: "Red", color: "bg-red-50 text-red-700", dot: "bg-red-500" },
];

interface AddFormData {
  company: string;
  position: string;
  job_url: string;
  notes: string;
  salary_expectation: string;
}

export default function Board() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingApp, setEditingApp] = useState<Application | null>(null);
  const [formData, setFormData] = useState<AddFormData>({
    company: "", position: "", job_url: "", notes: "", salary_expectation: "",
  });

  useEffect(() => {
    loadApplications();
  }, []);

  async function loadApplications() {
    const supabase = createClient();
    const { data } = await supabase
      .from("applications")
      .select("*")
      .order("created_at", { ascending: false });
    setApplications((data as Application[]) ?? []);
    setLoading(false);
  }

  async function handleDragEnd(result: DropResult) {
    if (!result.destination) return;
    const { draggableId, destination } = result;
    const newStage = destination.droppableId;

    setApplications((prev) =>
      prev.map((app) => app.id === draggableId ? { ...app, stage: newStage } : app)
    );

    const supabase = createClient();
    await supabase
      .from("applications")
      .update({ stage: newStage, applied_at: newStage === "applied" ? new Date().toISOString() : undefined })
      .eq("id", draggableId);
  }

  async function handleAdd() {
    if (!formData.company || !formData.position) return;
    const supabase = createClient();

    if (editingApp) {
      const { data } = await supabase
        .from("applications")
        .update({
          company: formData.company,
          position: formData.position,
          job_url: formData.job_url || null,
          notes: formData.notes || null,
          salary_expectation: formData.salary_expectation ? parseInt(formData.salary_expectation) : null,
        })
        .eq("id", editingApp.id)
        .select()
        .single();

      if (data) {
        setApplications((prev) => prev.map((a) => a.id === editingApp.id ? data as Application : a));
        setFormData({ company: "", position: "", job_url: "", notes: "", salary_expectation: "" });
        setEditingApp(null);
        setShowAddForm(false);
      }
      return;
    }

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data } = await supabase
      .from("applications")
      .insert({
        user_id: user.id,
        company: formData.company,
        position: formData.position,
        job_url: formData.job_url || null,
        notes: formData.notes || null,
        salary_expectation: formData.salary_expectation ? parseInt(formData.salary_expectation) : null,
        stage: "saved",
        follow_up_at: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      })
      .select()
      .single();

    if (data) {
      setApplications((prev) => [data as Application, ...prev]);
      setFormData({ company: "", position: "", job_url: "", notes: "", salary_expectation: "" });
      setShowAddForm(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Bu başvuruyu silmek istiyor musunuz?")) return;
    const supabase = createClient();
    await supabase.from("applications").delete().eq("id", id);
    setApplications((prev) => prev.filter((a) => a.id !== id));
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-400 text-sm">Yükleniyor...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Başvuru Takibi</h1>
          <p className="text-gray-500 text-sm mt-1">{applications.length} başvuru</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors"
        >
          + Başvuru Ekle
        </button>
      </div>

      {showAddForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <h2 className="text-lg font-bold text-gray-900 mb-5">
              {editingApp ? "Başvuruyu Düzenle" : "Yeni Başvuru"}
            </h2>
            <div className="space-y-4">
              {(["company", "position", "job_url", "notes"] as const).map((field) => (
                <div key={field}>
                  <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">
                    {field === "company" ? "Şirket *" : field === "position" ? "Pozisyon *" : field === "job_url" ? "İlan URL" : "Notlar"}
                  </label>
                  {field === "notes" ? (
                    <textarea
                      value={formData[field]}
                      onChange={(e) => setFormData((p) => ({ ...p, [field]: e.target.value }))}
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    />
                  ) : (
                    <input
                      type={field === "job_url" ? "url" : "text"}
                      value={formData[field]}
                      onChange={(e) => setFormData((p) => ({ ...p, [field]: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  )}
                </div>
              ))}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">Maaş Beklentisi (TL)</label>
                <input
                  type="number"
                  value={formData.salary_expectation}
                  onChange={(e) => setFormData((p) => ({ ...p, salary_expectation: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => { setShowAddForm(false); setEditingApp(null); }}
                className="flex-1 py-2.5 border border-gray-200 text-gray-700 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors"
              >
                İptal
              </button>
              <button
                onClick={handleAdd}
                className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors"
              >
                Kaydet
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="overflow-x-auto pb-4">
        <div className="flex gap-4 min-w-max">
          <DragDropContext onDragEnd={handleDragEnd}>
            {STAGES.map((stage) => (
              <StageColumn
                key={stage.id}
                stage={stage}
                applications={applications.filter((a) => a.stage === stage.id)}
                onEdit={(app) => {
                  setEditingApp(app);
                  setFormData({
                    company: app.company,
                    position: app.position,
                    job_url: app.job_url ?? "",
                    notes: app.notes ?? "",
                    salary_expectation: app.salary_expectation?.toString() ?? "",
                  });
                  setShowAddForm(true);
                }}
                onDelete={handleDelete}
              />
            ))}
          </DragDropContext>
        </div>
      </div>
    </div>
  );
}
