"use client";

import { Droppable } from "@hello-pangea/dnd";
import JobCard from "./JobCard";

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
  stage: {
    id: string;
    label: string;
    color: string;
    dot: string;
  };
  applications: Application[];
  onEdit: (app: Application) => void;
  onDelete: (id: string) => void;
}

export default function StageColumn({ stage, applications, onEdit, onDelete }: Props) {
  return (
    <div className="flex flex-col min-w-[250px] max-w-[280px] flex-shrink-0">
      <div className={`flex items-center gap-2 px-3 py-2 rounded-xl mb-3 ${stage.color}`}>
        <span className={`w-2 h-2 rounded-full ${stage.dot}`} />
        <span className="text-sm font-semibold">{stage.label}</span>
        <span className="ml-auto text-xs opacity-70 font-medium">{applications.length}</span>
      </div>

      <Droppable droppableId={stage.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 space-y-3 min-h-[200px] p-2 rounded-xl transition-colors ${
              snapshot.isDraggingOver ? "bg-blue-50 border-2 border-dashed border-blue-200" : ""
            }`}
          >
            {applications.map((app, index) => (
              <JobCard
                key={app.id}
                application={app}
                index={index}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}
