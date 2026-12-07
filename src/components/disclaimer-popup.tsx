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
      <AlertDialogContent className="la-disclaimer w-[calc(100%-3rem)] max-w-sm gap-4 rounded-xl bg-popover p-5 text-popover-foreground sm:max-w-lg sm:gap-7 sm:rounded-2xl sm:p-10">
        <AlertDialogHeader className="gap-2 text-left sm:gap-4">
          <AlertDialogTitle className="text-lg font-extrabold sm:text-2xl">DISCLAIMER</AlertDialogTitle>
          <AlertDialogDescription asChild>
            <div className="space-y-2 text-xs leading-5 text-popover-foreground/75 sm:space-y-4 sm:text-sm sm:leading-7">
              <p>This website is for information purposes only. It is not an advertisement or solicitation.</p>
              <p>The content here is not legal advice. By proceeding, you confirm you are accessing this website on your own accord.</p>
            </div>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction onClick={acknowledge} className="h-10 w-full rounded-lg text-sm font-bold sm:h-12 sm:text-base sm:w-auto sm:px-9">I AGREE</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}