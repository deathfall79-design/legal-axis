import { useEffect, useState } from "react";
import { useDisclaimer } from "@/components/disclaimer-context";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export function DisclaimerPopup() {
  const { acknowledge } = useDisclaimer();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(true);
  }, []);

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogContent className="la-disclaimer w-[calc(100%-2rem)] max-w-lg gap-7 rounded-2xl bg-popover p-7 text-popover-foreground sm:rounded-2xl sm:p-10">
        <AlertDialogHeader className="gap-4 text-left">
          <AlertDialogTitle className="text-2xl font-extrabold">DISCLAIMER</AlertDialogTitle>
          <AlertDialogDescription asChild>
            <div className="space-y-4 text-sm leading-7 text-popover-foreground/75">
              <p>This website is for information purposes only. It is not an advertisement or solicitation.</p>
              <p>The content here is not legal advice. By proceeding, you confirm you are accessing this website on your own accord.</p>
            </div>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction onClick={acknowledge} className="h-12 w-full rounded-lg font-bold sm:w-auto sm:px-9">I AGREE</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}