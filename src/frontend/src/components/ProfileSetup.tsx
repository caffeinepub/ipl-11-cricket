import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Trophy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useSaveUserProfile } from "../hooks/useQueries";

interface ProfileSetupProps {
  open: boolean;
  onComplete: () => void;
}

export default function ProfileSetup({ open, onComplete }: ProfileSetupProps) {
  const [name, setName] = useState("");
  const saveProfile = useSaveUserProfile();

  const handleSubmit = async () => {
    if (!name.trim()) {
      toast.error("Please enter your name");
      return;
    }
    try {
      await saveProfile.mutateAsync({ name: name.trim() });
      toast.success("Welcome to IPL 11!");
      onComplete();
    } catch (e: any) {
      toast.error(e.message || "Failed to save profile");
    }
  };

  return (
    <Dialog open={open}>
      <DialogContent
        className="bg-card border-border"
        data-ocid="profile_setup.dialog"
      >
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
              <Trophy className="w-5 h-5 text-primary" />
            </div>
            <DialogTitle className="font-display font-extrabold text-xl uppercase">
              Welcome to IPL 11!
            </DialogTitle>
          </div>
          <DialogDescription className="text-muted-foreground">
            You're in! Set up your profile to personalize your cricket
            experience.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-2">
          <Label className="text-xs uppercase tracking-wide text-muted-foreground">
            Your Name
          </Label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="mt-2 bg-muted/30"
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            autoFocus
            data-ocid="profile_setup.input"
          />
        </div>
        <Button
          onClick={handleSubmit}
          disabled={saveProfile.isPending}
          className="w-full mt-2 bg-primary text-white font-bold uppercase rounded-full"
          data-ocid="profile_setup.submit_button"
        >
          {saveProfile.isPending ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : null}
          Get Started
        </Button>
      </DialogContent>
    </Dialog>
  );
}
