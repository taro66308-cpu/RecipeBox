import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { FocusSession, InsertFocusSession } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export function useTimer() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const today = new Date().toISOString().split('T')[0];

  const {
    data: todaysSessions,
    isLoading,
    error,
  } = useQuery<FocusSession[]>({
    queryKey: ["/api/focus-sessions", { date: today }],
    retry: false,
  });

  const createSession = useMutation({
    mutationFn: async (sessionData: InsertFocusSession) => {
      const response = await apiRequest("POST", "/api/focus-sessions", sessionData);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/focus-sessions"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create focus session",
        variant: "destructive",
      });
    },
  });

  const updateSession = useMutation({
    mutationFn: async ({ id, ...sessionData }: { id: string } & Partial<FocusSession>) => {
      const response = await apiRequest("PUT", `/api/focus-sessions/${id}`, sessionData);
      return await response.json();
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/focus-sessions"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
      
      if (variables.completed) {
        toast({
          title: "Focus session completed! 🎯",
          description: "Great job staying focused!",
        });
      }
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update focus session",
        variant: "destructive",
      });
    },
  });

  return {
    todaysSessions,
    isLoading,
    error,
    createSession,
    updateSession,
  };
}
