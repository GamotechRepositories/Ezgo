import React from 'react';
import { ArrowLeft, Lock, ShieldCheck, Database, Eye, Mail, CheckCircle2 } from 'lucide-react';

interface PrivacyPolicyPageProps {
  onBack: () => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 pb-24 pt-4 lg:pt-24">
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Back Navigation */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200/80">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 hover:border-slate-300 transition cursor-pointer shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4 text-[#ff5c28]" />
            <span>Back to Home</span>
          </button>
          <span className="text-xs font-semibold text-slate-500">Last Updated: December 2026</span>
        </div>

        {/* Header Card */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-xs space-y-6">
          <div className="flex items-start gap-4 border-b border-slate-100 pb-6">
            <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#ff5c28] flex items-center justify-center shrink-0">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Privacy Policy
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                At <strong>EzzyGo</strong>, we respect your privacy and are committed to protecting your personal, event, and payment information.
              </p>
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-6 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <Database className="w-4 h-4 text-[#ff5c28]" />
                <span>1. Information We Collect</span>
              </h2>
              <p>When you use EzzyGo as a Host or Vendor, we may collect:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Account Details:</strong> Name, email address, phone number, and city/locality.</li>
                <li><strong>Event Requirements:</strong> Event type, date, time window, guest count, venue locality, and budget ceiling.</li>
                <li><strong>Vendor Verification (KYC):</strong> Business name, PAN/GST or identity documents, and bank/payout details for verified service providers.</li>
                <li><strong>Payment & Escrow Records:</strong> Transaction references processed securely through our payment gateway partners (we do not store raw card/UPI credentials).</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <Eye className="w-4 h-4 text-[#ff5c28]" />
                <span>2. How We Use Your Information</span>
              </h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>To match your event requirements with verified local vendors for reverse bidding.</li>
                <li>To hold and release escrow payments safely until event completion.</li>
                <li>To send real-time notifications about bids, bookings, and dispute resolutions.</li>
                <li>To prevent fraud, enforce platform safety, and comply with legal obligations.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>3. Contact Privacy & Data Protection</span>
              </h2>
              <p>
                Your personal contact details (phone number and email) remain <strong>hidden</strong> during open reverse bidding. Contact details are unlocked only after you accept a vendor&apos;s proposal and complete the escrow deposit.
              </p>
              <div className="p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-emerald-900 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>We never sell or rent your personal data to third-party marketers.</span>
              </div>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                4. Data Retention & Deletion
              </h2>
              <p>
                You can remove open or draft event requests anytime from <strong>My Events</strong>. To request full account deletion or data export, contact our support team.
              </p>
            </section>

            <section className="space-y-2 pt-2 border-t border-slate-100">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#ff5c28]" />
                <span>5. Contact Us</span>
              </h2>
              <p>
                If you have questions about this Privacy Policy or your data, reach out to us at{' '}
                <a href="mailto:support@ezzygo.in" className="text-[#ff5c28] font-bold hover:underline">
                  support@ezzygo.in
                </a>.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
