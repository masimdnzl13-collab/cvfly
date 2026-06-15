"use client";

import { Draggable } from "@hello-pangea/dnd";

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

interface Props {
  application: Application;
  index: number;
  onEdit: (app: Application) => void;
  onDelete: (id: string) => void;
}

export default function JobCard({ application, index, onEdit, onDelete }: Props) {
  const stageColors: Record<string, string> = {
    saved: "bg-gray-100 text-gray-600",
    applied: "bg-blue-100 text-blue-700",
    interview: "bg-yellow-100 text-yellow-700",
    offer: "bg-emerald-100 text-emerald-700",
    rejected: "bg-red-100 text-red-700",
  };

  const isFollowUpDue =
    application.follow_up_at &&
    new Date(application.follow_up_at) <= new Date();

  return (
    <Draggable draggableId={application.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`bg-white rounded-xl border p-4 shadow-sm cursor-grab active:cursor-grabbing transition-shadow ${
            snapshot.isDragging ? "shadow-lg border-blue-300" : "border-gray-200 hover:shadow-md"
          }`}
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-gray-900 truncate">
                {application.position}
              </h3>
              <p className="text-xs text-gray-500 truncate">{application.company}</p>
            </div>
            <div className="flex gap-1 flex-shrink-0">
              <button
                onClick={() => onEdit(application)}
                className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                title="Düzenle"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button
                onClick={() => onDelete(application.id)}
                className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                title="Sil"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>

          {application.salary_expectation && (
            <div className="text-xs text-gray-500 mb-2">
              💰 ₺{application.salary_expectation.toLocaleString("tr-TR")}
            </div>
          )}

          {application.applied_at && (
            <div className="text-xs text-gray-400 mb-2">
              📅 {new Date(application.applied_at).toLocaleDateString("tr-TR")}
            </div>
          )}

          {isFollowUpDue && (
            <div className="text-xs text-yellow-700 bg-yellow-50 px-2 py-1 rounded-lg mb-2">
              ⏰ Takip zamanı!
            </div>
          )}

          {application.notes && (
            <p className="text-xs text-gray-500 line-clamp-2 mt-1">{application.notes}</p>
          )}

          {application.job_url && (
            <a
              href={application.job_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 text-xs text-blue-600 hover:underline block truncate"
            >
              İlanı Gör →
            </a>
          )}
        </div>
      )}
    </Draggable>
  );
}
