import React, { Suspense, createElement } from "react";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useTranslation } from "react-i18next";

interface Document {
  title: string;
  content: React.LazyExoticComponent<React.FC>;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface DocumentConsentProps {
  id: string;
  label: React.ReactNode;
  documents: Document[];
  onConsentGiven: () => void;
  onConsentDenied: () => void;
}

const DocumentConsent: React.FC<DocumentConsentProps> = ({
  id,
  label,
  documents,
  onConsentGiven,
  onConsentDenied,
}) => {
  const { t } = useTranslation();

  return (
    <div className="flex items-center gap-3">
      <Checkbox
        id={id}
        onCheckedChange={(checked) => {
          if (checked) {
            onConsentGiven();
            return;
          }
          onConsentDenied();
        }}
      />
      <Label htmlFor={id} className="cursor-pointer">
        <p className="font-normal text-xs">{label}</p>
      </Label>
      {documents.map(({ title, content: document, open, onOpenChange }) => (
        <Dialog
          key={title}
          open={open}
          onOpenChange={onOpenChange}
          modal={true}
        >
          <DialogContent className="sm:max-w-lg md:max-w-2xl">
            <DialogHeader>
              <DialogTitle>{title}</DialogTitle>
            </DialogHeader>
            <Suspense fallback={<div>{t("loading")}</div>}>
              {createElement(document)}
            </Suspense>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
};

export default DocumentConsent;
