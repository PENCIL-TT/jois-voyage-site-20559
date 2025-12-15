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
      <DialogContent className="sm:max-w-[520px] rounded-3xl px-8 py-10">
        <DialogHeader className="space-y-2">
          <DialogTitle className="text-3xl font-heading font-bold">
            Contact Us
          </DialogTitle>
          <DialogDescription className="text-base text-muted-foreground">
            Reach out to us using the details below
          </DialogDescription>
        </DialogHeader>

        {/* CONTACT DETAILS */}
        <div className="mt-8 space-y-6">
          {/* ADDRESS */}
          <div className="flex items-start gap-4">
            <div className="h-11 w-11 shrink-0 rounded-full bg-gradient-to-br from-blue-500 to-sky-400 flex items-center justify-center shadow-md">
              <MapPin className="h-5 w-5 text-white" />
            </div>

            <div>
              <h4 className="text-sm font-semibold text-gray-900">
                Address
              </h4>
              <p className="text-sm leading-relaxed text-muted-foreground mt-1">
                1/13, MR Radha Street, Pudupakkam, <br />
                OMR Near SIPCOT Siruseri, <br />
                Chennai – 603103
              </p>
            </div>
          </div>

          {/* PHONE */}
          <div className="flex items-start gap-4">
            <div className="h-11 w-11 shrink-0 rounded-full bg-gradient-to-br from-green-500 to-emerald-400 flex items-center justify-center shadow-md">
              <Phone className="h-5 w-5 text-white" />
            </div>

            <div>
              <h4 className="text-sm font-semibold text-gray-900">
                Phone
              </h4>
              <div className="text-sm text-muted-foreground mt-1 space-y-0.5">
                <p>+91 99404 55190</p>
                <p>+91 99404 55580</p>
              </div>
            </div>
          </div>

          {/* EMAIL */}
          <div className="flex items-start gap-4">
            <div className="h-11 w-11 shrink-0 rounded-full bg-gradient-to-br from-purple-500 to-pink-400 flex items-center justify-center shadow-md">
              <Mail className="h-5 w-5 text-white" />
            </div>

            <div>
              <h4 className="text-sm font-semibold text-gray-900">
                Email
              </h4>
              <p className="text-sm text-muted-foreground mt-1">
                admin@joischools.com
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
