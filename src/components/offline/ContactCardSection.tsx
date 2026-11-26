import React, { useState } from "react";
import { motion } from "motion/react";
import LocalPhoneRounded from "@mui/icons-material/LocalPhoneRounded";
import HomeRounded from "@mui/icons-material/HomeRounded";
import ContentCopyRounded from "@mui/icons-material/ContentCopyRounded";
import PrintRounded from "@mui/icons-material/PrintRounded";

interface ContactCardSectionProps {
  cycloneName: string;
  radioChannel: string;
  onExportIAP: () => void;
}

export const ContactCardSection: React.FC<ContactCardSectionProps> = ({
  cycloneName,
  radioChannel,
  onExportIAP,
}) => {
  const [contactFamilyName, setContactFamilyName] = useState("The Sharma Family");
  const [contactOutOfTownName, setContactOutOfTownName] = useState("Uncle David (Bangalore)");
  const [contactOutOfTownPhone, setContactOutOfTownPhone] = useState("+91 98765 43210");
  const [contactMeetingSpot, setContactMeetingSpot] = useState(
    "City High School Memorial Ground"
  );
  const [contactDoctorName, setContactDoctorName] = useState(
    "Dr. Rao (District Community Clinic)"
  );
  const [contactDoctorPhone, setContactDoctorPhone] = useState("+91 91234 56789");
  const [contactCopied, setContactCopied] = useState(false);

  const handleCopyContactCard = () => {
    const cardText = [
      "--- EMERGENCY CONTACT CARD ---",
      `Family: ${contactFamilyName}`,
      `Out-of-Town Relative: ${contactOutOfTownName} (${contactOutOfTownPhone})`,
      `Safe Meeting Point: ${contactMeetingSpot}`,
      `Primary Doctor: ${contactDoctorName} (${contactDoctorPhone})`,
      `Emergency VHF Channel: ${radioChannel}`,
      `Official Helplines: 112 (India Emergency), 1078 (NDMA)`,
      `Storm Watched: Cyclone ${cycloneName}`,
    ].join("\n");
    navigator.clipboard?.writeText(cardText);
    setContactCopied(true);
    setTimeout(() => setContactCopied(false), 2200);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-6 bg-white border-2 border-slate-200 rounded-3xl p-4 sm:p-5 shadow-xs space-y-3">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <LocalPhoneRounded className="text-emerald-600" fontSize="small" />
            <h2 className="font-extrabold text-slate-900 text-sm sm:text-base">
              Emergency Pocket ID Card Maker
            </h2>
          </div>
          <p className="text-xs text-slate-600">
            Fill in your family&apos;s essential meeting point and phone numbers. Keep a printed or screenshotted copy in each child&apos;s backpack.
          </p>

          <div>
            <label htmlFor="card-family-name" className="text-[11px] font-bold text-slate-700 block mb-1">
              Family / Household Name
            </label>
            <input
              id="card-family-name"
              type="text"
              value={contactFamilyName}
              onChange={(e) => setContactFamilyName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 font-semibold"
            />
          </div>

          <div>
            <label htmlFor="card-relative-name" className="text-[11px] font-bold text-slate-700 block mb-1">
              Out-of-Town Relative / Contact
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                id="card-relative-name"
                type="text"
                placeholder="Name & City"
                value={contactOutOfTownName}
                onChange={(e) => setContactOutOfTownName(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800"
              />
              <input
                aria-label="Out-of-town relative phone"
                type="text"
                placeholder="Phone Number"
                value={contactOutOfTownPhone}
                onChange={(e) => setContactOutOfTownPhone(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800"
              />
            </div>
          </div>

          <div>
            <label htmlFor="card-meeting-spot" className="text-[11px] font-bold text-slate-700 block mb-1">
              Safe Family Meeting Spot (Outside home)
            </label>
            <input
              id="card-meeting-spot"
              type="text"
              value={contactMeetingSpot}
              onChange={(e) => setContactMeetingSpot(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800"
            />
          </div>

          <div>
            <label htmlFor="card-doctor-name" className="text-[11px] font-bold text-slate-700 block mb-1">
              Family Doctor or Pediatrician
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                id="card-doctor-name"
                type="text"
                placeholder="Doctor Name"
                value={contactDoctorName}
                onChange={(e) => setContactDoctorName(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800"
              />
              <input
                aria-label="Doctor phone number"
                type="text"
                placeholder="Doctor Phone"
                value={contactDoctorPhone}
                onChange={(e) => setContactDoctorPhone(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between">
          <div className="p-5 rounded-3xl bg-gradient-to-tr from-sky-700 to-indigo-800 text-white shadow-lg relative overflow-hidden border-4 border-white">
            <div className="flex items-center justify-between border-b border-white/20 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xl">🛡️</span>
                <div>
                  <div className="text-[10px] tracking-wider uppercase font-black text-sky-100">
                    EMERGENCY POCKET CARD
                  </div>
                  <div className="font-black text-sm">{contactFamilyName}</div>
                </div>
              </div>
              <span className="text-[10px] font-black bg-white/20 px-2.5 py-0.5 rounded-full border border-white/30">
                HELPLINE: 112 / NDMA 1078
              </span>
            </div>

            <div className="space-y-3 mt-3.5 text-xs">
              <div>
                <span className="text-[10px] text-sky-100 uppercase font-bold block">
                  Safe Meeting Spot:
                </span>
                <strong className="text-white text-xs sm:text-sm font-bold flex items-center gap-1 mt-0.5">
                  <HomeRounded fontSize="inherit" />
                  <span>{contactMeetingSpot}</span>
                </strong>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <div className="bg-white/10 p-2.5 rounded-xl border border-white/10">
                  <span className="text-[10px] text-sky-100 uppercase font-bold block">
                    Out-of-Town Relative:
                  </span>
                  <div className="font-bold text-white mt-0.5">{contactOutOfTownName}</div>
                  <div className="text-sky-100 font-mono text-[11px]">{contactOutOfTownPhone}</div>
                </div>

                <div className="bg-white/10 p-2.5 rounded-xl border border-white/10">
                  <span className="text-[10px] text-sky-100 uppercase font-bold block">
                    Doctor / Clinic:
                  </span>
                  <div className="font-bold text-white mt-0.5">{contactDoctorName}</div>
                  <div className="text-sky-100 font-mono text-[11px]">{contactDoctorPhone}</div>
                </div>
              </div>

              <div className="bg-black/20 p-2.5 rounded-xl border border-white/10 text-[11px]">
                <span className="font-bold text-amber-200">📻 Emergency Frequency: </span>
                <span>{radioChannel}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-3">
            <button
              type="button"
              onClick={handleCopyContactCard}
              className="flex-1 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
            >
              <ContentCopyRounded fontSize="small" />
              <span>{contactCopied ? "✓ Card Copied!" : "Copy Pocket Card"}</span>
            </button>
            <button
              type="button"
              onClick={onExportIAP}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1"
            >
              <PrintRounded fontSize="small" />
              <span>Print</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
