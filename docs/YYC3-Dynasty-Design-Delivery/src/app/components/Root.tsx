import { Outlet } from "react-router";
import { Navigation } from "./Navigation";
import { AIAssistantHub } from "./AIAssistantHub";
import { WorkflowProvider } from "../store/WorkflowContext";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

export function Root() {
  return (
    <WorkflowProvider>
      <DndProvider backend={HTML5Backend}>
        <div className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] font-sans selection:bg-[var(--color-accent-gold)]/30">
          <Navigation />
          <main className="pt-14 pb-10 min-h-screen">
            <Outlet />
          </main>
          <AIAssistantHub />
        </div>
      </DndProvider>
    </WorkflowProvider>
  );
}
