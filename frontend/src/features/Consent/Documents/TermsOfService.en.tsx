import React from "react";

import { ScrollArea } from "@radix-ui/react-scroll-area";

export const TermsOfService: React.FC = () => {
  return (
    <ScrollArea className="h-96 p-4 overflow-y-auto border rounded-md">
      <div className="space-y-4 text-sm">
        <h1>Terms of Service</h1>
        <p>
          Your privacy is important to us. This Privacy Policy explains how we
          collect, use, and protect your personal information when you use our
          services.
        </p>
        <h2>Information We Collect</h2>
        <p>
          We may collect personal information such as your name, email address,
          and payment details when you register for an account or make a
          purchase.
        </p>
        <h2>How We Use Your Information</h2>
        <p>
          We use your personal information to provide and improve our services,
          process transactions, and communicate with you about your account.
        </p>
        <h2>Data Security</h2>
        <p>
          We implement appropriate security measures to protect your personal
          information from unauthorized access, alteration, disclosure, or
          destruction.
        </p>
        <h2>Your Rights</h2>
        <p>
          You have the right to access, correct, or delete your personal
          information. You can also opt-out of receiving marketing
          communications from us.
        </p>
        <h2>Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. We will notify
          you of any changes by posting the new policy on our website.
        </p>
      </div>
    </ScrollArea>
  );
};

export default TermsOfService;
