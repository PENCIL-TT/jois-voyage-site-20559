import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Phone, Mail, MapPin } from "lucide-react";

interface ContactDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ContactDialog = ({ open, onOpenChange }: ContactDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-heading">
            Contact Us
          </DialogTitle>
          <DialogDescription>
            Reach out to us using the details below.
          </DialogDescription>
        </DialogHeader>

        {/* CONTACT DETAILS ONLY */}
        <div className="mt-6 space-y-5">
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-jois-blue mt-1" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              1/13, MR Radha Street, Pudupakkam, OMR Near SIPCOT Siruseri, <br />
              Chennai – 603103
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Phone className="h-5 w-5 text-jois-blue" />
            <div className="text-sm text-muted-foreground">
              <p>+91 99404 55190</p>
              <p>+91 99404 55580</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-jois-blue" />
            <p className="text-sm text-muted-foreground">
              admin@joischools.com
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
