import { useState } from "react";
import { MobileContainer } from "@/components/ui/mobile-container";
import { GlassmorphismCard } from "@/components/ui/glassmorphism-card";
import { BottomNavigation } from "@/components/ui/bottom-navigation";
import { Button } from "@/components/ui/button";
import { Plus, MoreVertical } from "lucide-react";
import { useJournal } from "@/hooks/useJournal";
import { format } from "date-fns";

const moodEmojis = ["😊", "😌", "😐", "😔", "😰"];
const moodLabels = ["Excellent", "Good", "Okay", "Low", "Stressed"];

export default function Journal() {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const { entries, createEntry, isLoading } = useJournal();

  const handleCreateEntry = () => {
    // TODO: Open create entry modal/form
    console.log("Create journal entry");
  };

  const handleMoodSelect = (moodIndex: number) => {
    setSelectedMood(moodIndex);
    // TODO: Create mood entry
    console.log("Mood selected:", moodIndex);
  };

  if (isLoading) {
    return (
      <MobileContainer>
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </MobileContainer>
    );
  }

  return (
    <MobileContainer>
      <div className="min-h-screen pb-24">
        <div className="safe-area-top"></div>
        
        {/* Header */}
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-foreground">Journal</h1>
            <Button
              onClick={handleCreateEntry}
              className="w-10 h-10 rounded-lg gradient-primary touch-target card-hover"
              size="icon"
              data-testid="button-create-entry"
            >
              <Plus className="text-primary-foreground" size={20} />
            </Button>
          </div>
          
          {/* Mood Today */}
          <GlassmorphismCard>
            <h3 className="text-lg font-semibold text-foreground mb-4">How are you feeling today?</h3>
            
            <div className="flex justify-between items-center mb-4">
              {moodEmojis.map((emoji, index) => (
                <Button
                  key={index}
                  onClick={() => handleMoodSelect(index + 1)}
                  variant="ghost"
                  className={`flex flex-col items-center space-y-2 touch-target card-hover p-2 ${
                    selectedMood === index + 1 ? "scale-110" : ""
                  }`}
                  data-testid={`button-mood-${moodLabels[index].toLowerCase()}`}
                >
                  <div className={`rounded-full flex items-center justify-center text-2xl transition-all ${
                    selectedMood === index + 1 
                      ? "w-14 h-14 bg-chart-1 shadow-lg" 
                      : "w-12 h-12 bg-chart-2"
                  }`}>
                    {emoji}
                  </div>
                  <span className={`text-xs transition-all ${
                    selectedMood === index + 1 
                      ? "font-medium text-primary" 
                      : "text-muted-foreground"
                  }`}>
                    {moodLabels[index]}
                  </span>
                </Button>
              ))}
            </div>
          </GlassmorphismCard>
        </div>
        
        {/* Recent Entries */}
        <div className="px-6 space-y-4">
          {entries?.length ? entries.map((entry) => (
            <GlassmorphismCard key={entry.id}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{entry.moodEmoji || "😊"}</div>
                  <div>
                    <p className="font-semibold text-foreground">{entry.title || "Untitled"}</p>
                    <p className="text-sm text-muted-foreground">
                      {format(new Date(entry.createdAt!), "MMMM d, yyyy • h:mm a")}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8 rounded-lg glassmorphism touch-target"
                  data-testid={`button-entry-menu-${entry.id}`}
                >
                  <MoreVertical className="text-muted-foreground" size={16} />
                </Button>
              </div>
              
              <p className="text-foreground leading-relaxed mb-4 line-clamp-3">
                {entry.content}
              </p>
              
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                {entry.location && <span>📍 {entry.location}</span>}
                {entry.weather && <span>🌤️ {entry.weather}</span>}
                {entry.tags && entry.tags.length > 0 && (
                  <span>🏷️ {entry.tags.slice(0, 2).join(", ")}</span>
                )}
              </div>
            </GlassmorphismCard>
          )) : (
            <GlassmorphismCard className="text-center py-8">
              <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4">
                <Plus className="text-primary-foreground" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Start your journal</h3>
              <p className="text-muted-foreground mb-4">
                Document your thoughts, feelings, and daily experiences to track your wellness journey.
              </p>
              <Button
                onClick={handleCreateEntry}
                className="gradient-primary text-primary-foreground"
                data-testid="button-create-first-entry"
              >
                Write Your First Entry
              </Button>
            </GlassmorphismCard>
          )}
        </div>
        
        <BottomNavigation />
      </div>
    </MobileContainer>
  );
}
