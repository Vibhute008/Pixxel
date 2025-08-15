import { useState } from "react";
import { Edit, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";
import { useConvexMutation } from "@/hooks/use-convex-query";
import { api } from "@/convex/_generated/api";
import { toast } from "sonner";

export default function ProjectCard({ project, onEdit }) {
  const { mutate: deleteProject, isLoading } = useConvexMutation(
    api.projects.deleteProject
  );
  const [showConfirm, setShowConfirm] = useState(false);

  const lastUpdated = formatDistanceToNow(new Date(project.updatedAt), {
    addSuffix: true,
  });

  const handleDelete = async () => {
    try {
      await deleteProject({ projectId: project._id });
      toast.success("Project deleted successfully");
    } catch (error) {
      console.error("Error deleting project:", error);
      toast.error("Failed to delete project. Please try again.");
    } finally {
      setShowConfirm(false);
    }
  };

  // Dynamic gradient colors based on project theme
  const gradientStart = project.themeColorStart || "#1e3a8a";
  const gradientEnd = project.themeColorEnd || "#9333ea";

  return (
    <>
      <Card className="py-0 group relative bg-slate-800/50 overflow-hidden hover:border-white/20 transition-all hover:transform hover:scale-[1.02]">
        {/* Thumbnail */}
        <div className="aspect-video bg-slate-700 relative overflow-hidden">
          {project.thumbnailUrl && (
            <img
              src={project.thumbnailUrl}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          )}

          {/* Hover Actions */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <Button variant="glass" size="sm" onClick={onEdit} className="gap-2">
              <Edit className="h-4 w-4" />
              Edit
            </Button>
            <Button
              variant="glass"
              size="sm"
              onClick={() => setShowConfirm(true)}
              className="gap-2 text-red-400 hover:text-red-300"
              disabled={isLoading}
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </Button>
          </div>
        </div>

        {/* Project Info */}
        <CardContent className="pb-6">
          <h3 className="font-semibold text-white mb-1 truncate">
            {project.title}
          </h3>

          <div className="flex items-center justify-between text-sm text-white/70">
            <span>Updated {lastUpdated}</span>
            <Badge
              variant="secondary"
              className="text-xs bg-slate-700 text-white/70"
            >
              {project.width} × {project.height}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Custom Delete Confirmation */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div
            className="p-6 rounded-2xl shadow-lg w-[90%] max-w-sm text-center border border-transparent animate-glow"
            style={{
              background: `linear-gradient(135deg, ${gradientStart}, ${gradientEnd})`,
              boxShadow: `0 0 20px ${gradientStart}80, 0 0 40px ${gradientEnd}60`,
            }}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-white text-lg font-semibold">
                Delete Project
              </h2>
              <button
                onClick={() => setShowConfirm(false)}
                className="text-white/80 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-white/90 text-sm mb-6">
              Are you sure you want to delete{" "}
              <span className="font-bold">{project.title}</span>? This action
              cannot be undone.
            </p>
            <div className="flex gap-3 justify-center">
              <Button
                variant="destructive"
                onClick={handleDelete}
                disabled={isLoading}
              >
                Yes, Delete
              </Button>
              <Button
                variant="secondary"
                onClick={() => setShowConfirm(false)}
                className="bg-white/20 text-white hover:bg-white/30"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Tailwind Custom Animation */}
      <style jsx>{`
        @keyframes glow {
          0% {
            box-shadow: 0 0 20px ${gradientStart}80, 0 0 40px ${gradientEnd}60;
          }
          50% {
            box-shadow: 0 0 30px ${gradientEnd}90, 0 0 60px ${gradientStart}70;
          }
          100% {
            box-shadow: 0 0 20px ${gradientStart}80, 0 0 40px ${gradientEnd}60;
          }
        }
        .animate-glow {
          animation: glow 3s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}
