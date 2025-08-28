import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Habit, InsertHabit, InsertHabitCompletion } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export function useHabits() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const {
    data: habits,
    isLoading,
    error,
  } = useQuery<Habit[]>({
    queryKey: ["/api/habits"],
    retry: false,
  });

  const createHabit = useMutation({
    mutationFn: async (habitData: InsertHabit) => {
      const response = await apiRequest("POST", "/api/habits", habitData);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/habits"] });
      toast({
        title: "Success",
        description: "Habit created successfully!",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create habit",
        variant: "destructive",
      });
    },
  });

  const updateHabit = useMutation({
    mutationFn: async ({ id, ...habitData }: { id: string } & Partial<InsertHabit>) => {
      const response = await apiRequest("PUT", `/api/habits/${id}`, habitData);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/habits"] });
      toast({
        title: "Success",
        description: "Habit updated successfully!",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update habit",
        variant: "destructive",
      });
    },
  });

  const deleteHabit = useMutation({
    mutationFn: async (habitId: string) => {
      const response = await apiRequest("DELETE", `/api/habits/${habitId}`);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/habits"] });
      toast({
        title: "Success",
        description: "Habit deleted successfully!",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete habit",
        variant: "destructive",
      });
    },
  });

  const completeHabit = useMutation({
    mutationFn: async ({ habitId, count = 1, notes }: { habitId: string; count?: number; notes?: string }) => {
      const response = await apiRequest("POST", `/api/habits/${habitId}/complete`, { count, notes });
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/habits"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
      toast({
        title: "Great job! 🎉",
        description: "Habit completed successfully!",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to complete habit",
        variant: "destructive",
      });
    },
  });

  return {
    habits,
    isLoading,
    error,
    createHabit,
    updateHabit,
    deleteHabit,
    completeHabit,
  };
}
