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
      {/* Added max-h and overflow-y-auto so the popup is scrollable on smaller screens */}
      <DialogContent className="sm:max-w-[560px] rounded-3xl px-8 py-10 max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-2">
          <DialogTitle className="text-3xl font-heading font-bold">
            Contact Us
          </DialogTitle>
          <DialogDescription className="text-base text-muted-foreground">
            Reach out to us using the details below or find us on the map.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-8 flex flex-col gap-8">
          {/* CONTACT DETAILS */}
          <div className="space-y-6">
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

          {/* EMBEDDED MAP */}
          <div className="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.3396125762533!2d80.19853417934569!3d12.8213174!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525b9b91a3142b%3A0x3b99c67273630ea6!2sJunior%20Odyssey%20International%20School!5e0!3m2!1sen!2sin!4v1777627128830!5m2!1sen!2sin"
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="School Location Map"
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
