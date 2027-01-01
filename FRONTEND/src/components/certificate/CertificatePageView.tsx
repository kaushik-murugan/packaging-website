"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  FileText,
  FolderOpen,
  Newspaper,
  X,
} from "lucide-react";
import {
  CERTIFICATE_PAGE_CONTENT,
  type CertificateArchiveRecord,
} from "@/lib/constants/content";

function PreviewIcon({ record }: { record: CertificateArchiveRecord }) {
  const iconClass = "size-7 text-[#4B524C]";

  if (record.previewIcon === "article") {
    return <Newspaper className={iconClass} aria-hidden="true" />;
  }
  if (record.previewIcon === "folder") {
    return <FolderOpen className={iconClass} aria-hidden="true" />;
  }
  if (record.previewIcon === "quality") {
    return <BadgeCheck className={iconClass} aria-hidden="true" />;
  }
  return <FileText className={iconClass} aria-hidden="true" />;
}

function DocumentPreview({
  record,
  compact = false,
  onOpen,
}: {
  record: CertificateArchiveRecord;
  compact?: boolean;
  onOpen: (record: CertificateArchiveRecord) => void;
}) {
  const isAvailable =
    record.availability === "available" &&
    Boolean(record.documentUrl || record.previewImage);

  const preview = (
    <>
      <div className="flex items-center justify-between gap-3 border-b border-[#E8E4DA] pb-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#4B524C]">
          PLATE {record.index}
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#1D6640] sm:text-[10px]">
          {isAvailable ? "DOCUMENT AVAILABLE" : "AWAITING UPLOAD"}
        </span>
      </div>

      {isAvailable && record.previewImage ? (
        <div className="flex min-h-44 flex-1 items-center justify-center py-5">
          {/* Configured preview assets use the same document viewer interaction. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={record.previewImage}
            alt={`${record.title} document preview`}
            className="max-h-72 max-w-full object-contain"
          />
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 py-8 text-center">
          <PreviewIcon record={record} />
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#20231F] sm:text-[11px]">
            {record.previewLabel}
          </span>
          {!compact && (
            <span className="max-w-xs text-xs leading-relaxed text-[#4B524C]">
              {record.previewDetail}
            </span>
          )}
        </div>
      )}

      <div className="flex items-center justify-between gap-3 border-t border-[#E8E4DA] pt-3">
        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#4B524C]">
          {record.index === "01" ? "UNIQ PRINTERS · SIVAKASI" : "PROVISIONAL"}
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#4B524C]">
          {isAvailable ? "VIEW DOCUMENT" : "DOCUMENT PENDING"}
        </span>
      </div>
    </>
  );

  const className = compact
    ? "flex min-h-[180px] w-full flex-col justify-between border border-[#E8E4DA] bg-white p-5 text-left shadow-sm transition-colors hover:border-[#1D6640]"
    : "flex min-h-[320px] w-full flex-col justify-between border border-[#E8E4DA] bg-white p-7 text-left shadow-[0_8px_24px_rgba(32,35,31,0.07)] transition-colors hover:border-[#1D6640] sm:p-10";

  if (isAvailable) {
    return (
      <button type="button" className={className} onClick={() => onOpen(record)}>
        {preview}
      </button>
    );
  }

  return <div className={className}>{preview}</div>;
}

function DocumentViewer({
  record,
  onClose,
}: {
  record: CertificateArchiveRecord;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const isPdf = record.documentUrl?.toLowerCase().endsWith(".pdf");

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#20231F]/80 p-4 backdrop-blur-sm"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${record.title} document viewer`}
        className="flex max-h-[calc(100vh-32px)] w-full max-w-5xl flex-col bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#E8E4DA] px-5 py-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#1D6640]">
              {record.category}
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-lora)] text-xl font-semibold text-[#20231F]">
              {record.title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close document viewer"
            className="inline-flex size-10 items-center justify-center border border-[#E8E4DA] text-[#20231F] transition-colors hover:border-[#1D6640] hover:text-[#1D6640] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6640]"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-auto bg-[#FCF9F2] p-4 sm:p-8">
          {isPdf ? (
            <iframe
              src={record.documentUrl}
              title={`${record.title} PDF`}
              className="h-[70vh] w-full border border-[#E8E4DA] bg-white"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={record.documentUrl || record.previewImage}
              alt={record.title}
              className="mx-auto max-h-[70vh] w-auto max-w-full object-contain"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export function CertificatePageView() {
  const { hero, introduction, closingCta, records } = CERTIFICATE_PAGE_CONTENT;
  const [activeDocument, setActiveDocument] =
    useState<CertificateArchiveRecord | null>(null);

  const featuredRecord = records[0];
  const leftRecord = records[1];
  const stackedRecords = records.slice(2);

  return (
    <div className="bg-[#FCF9F2] text-[#20231F] [font-family:var(--font-source-sans-3)]">
      <section className="border-b border-[#E8E4DA] bg-[#FCF9F2]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-20">
          <div className="lg:col-span-6">
            <div className="mb-5 flex items-center gap-3">
              <span className="size-2 bg-[#1D6640]" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#1D6640]">
                {hero.eyebrow}
              </span>
            </div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#4B524C] sm:text-[11px]">
              {hero.label}
            </p>
            <h1 className="max-w-xl font-[family-name:var(--font-lora)] text-[44px] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[58px] lg:text-[68px]">
              {hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-[1.75] text-[#4B524C] sm:text-lg">
              {hero.description}
            </p>
            <div className="mt-8 grid max-w-xl grid-cols-3 border-y border-[#E8E4DA]">
              {[
                ["ARCHIVE", "04 Records"],
                ["ORIGIN", "Sivakasi, India"],
                ["STATUS", "Provisional"],
              ].map(([label, value], index) => (
                <div
                  key={label}
                  className={`flex min-w-0 flex-col gap-1 py-4 ${index > 0 ? "border-l border-[#E8E4DA] pl-3 sm:pl-5" : ""}`}
                >
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#4B524C] sm:text-[10px]">
                    {label}
                  </span>
                  <span className={`text-xs font-semibold sm:text-sm ${label === "STATUS" ? "text-[#1D6640]" : "text-[#20231F]"}`}>
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative min-h-[360px] px-2 py-4 sm:min-h-[430px] sm:px-6">
              <div className="absolute right-0 top-0 h-[300px] w-[58%] bg-[#1D6640] sm:h-[360px]" aria-hidden="true" />
              <div className="absolute left-[8%] top-10 h-[300px] w-[78%] rotate-[2deg] border border-[#E8E4DA] bg-[#DDE9DF] sm:h-[350px]" aria-hidden="true" />
              <div className="absolute left-[3%] right-[8%] top-20 z-10 min-h-[280px] rotate-[-1.5deg] border border-[#E8E4DA] bg-white p-6 shadow-[0_14px_28px_rgba(32,35,31,0.10)] sm:min-h-[320px] sm:p-8">
                <div className="flex items-center justify-between border-b border-[#E8E4DA] pb-4">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#4B524C] sm:text-[10px]">
                    FOLIO · 01 — 04
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#1D6640] sm:text-[10px]">
                    INDEX
                  </span>
                </div>
                <div className="flex flex-col gap-4 py-10" aria-hidden="true">
                  <div className="h-2.5 w-1/2 bg-[#E8E4DA]" />
                  <div className="h-px w-full bg-[#E8E4DA]" />
                  <div className="h-px w-5/6 bg-[#E8E4DA]" />
                  <div className="h-px w-3/4 bg-[#E8E4DA]" />
                </div>
                <div className="flex items-center justify-between border-t border-[#E8E4DA] pt-4">
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#4B524C]">UNIQ PRINTERS</span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#4B524C]">CORPORATE ARCHIVE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E8E4DA] bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#1D6640]">
              {introduction.eyebrow}
            </p>
            <h2 className="font-[family-name:var(--font-lora)] text-3xl font-semibold tracking-tight sm:text-4xl">
              {introduction.title}
            </h2>
          </div>
          <div className="lg:col-span-7 lg:border-l lg:border-[#E8E4DA] lg:pl-12">
            <p className="max-w-2xl text-base leading-relaxed text-[#4B524C] sm:text-lg">
              {introduction.description}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6 lg:px-10 lg:gap-16">
          <nav aria-label="Certificate archive index" className="grid grid-cols-2 border-y border-[#E8E4DA] lg:grid-cols-4">
            {records.map((record, index) => (
              <a
                key={record.id}
                href={`#doc-${record.id}`}
                className={`flex min-w-0 items-center justify-between gap-2 px-3 py-4 transition-colors hover:bg-white/70 sm:px-4 ${index < 2 ? "border-b border-[#E8E4DA] lg:border-b-0" : ""} ${index % 2 === 1 ? "border-l border-[#E8E4DA]" : ""} ${index > 0 ? "lg:border-l lg:border-[#E8E4DA]" : ""}`}
              >
                <div className="flex min-w-0 items-baseline gap-2">
                  <span className="font-mono text-xs font-semibold text-[#1D6640]">{record.index}</span>
                  <span className="truncate text-xs font-medium sm:text-sm">{record.title}</span>
                </div>
                <span className="hidden font-mono text-[9px] uppercase tracking-[0.12em] text-[#4B524C] sm:block">
                  Pending
                </span>
              </a>
            ))}
          </nav>

          <article id="doc-01" className="scroll-mt-28 grid grid-cols-1 items-center gap-8 border-b border-[#E8E4DA] pb-12 sm:gap-12 lg:grid-cols-12 lg:pb-16">
            <div className="bg-[#DDE9DF]/55 p-5 sm:p-8 lg:col-span-7 lg:p-10">
              <DocumentPreview record={featuredRecord} onOpen={setActiveDocument} />
            </div>
            <div className="flex flex-col gap-5 lg:col-span-5 lg:gap-6">
              <div className="flex items-center justify-between border-b border-[#E8E4DA] pb-3">
                <span className="font-mono text-base font-semibold text-[#1D6640]">{featuredRecord.index}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#4B524C]">{featuredRecord.category}</span>
              </div>
              <h3 className="font-[family-name:var(--font-lora)] text-3xl font-semibold leading-tight sm:text-4xl">{featuredRecord.title}</h3>
              <p className="text-base leading-relaxed text-[#4B524C]">{featuredRecord.description}</p>
              <div className="border-y border-[#E8E4DA] text-xs">
                {[
                  ["Category", featuredRecord.metadata.category],
                  ["Issue Date", featuredRecord.metadata.issueDate],
                  ["Status", featuredRecord.metadata.status],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-4 border-b border-[#E8E4DA] py-3 last:border-b-0">
                    <span className="font-mono uppercase tracking-[0.12em] text-[#4B524C]">{label}</span>
                    <span className={`text-right ${label === "Status" ? "font-mono text-[10px] font-medium text-[#1D6640]" : "font-medium"}`}>{value}</span>
                  </div>
                ))}
              </div>
              <span className="inline-flex self-start items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#20231F]">
                DOCUMENT PENDING
              </span>
            </div>
          </article>

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <article id="doc-02" className="scroll-mt-28 flex flex-col gap-5 lg:col-span-5 lg:border-r lg:border-[#E8E4DA] lg:pr-10">
              <div className="flex items-center justify-between">
                <span className="font-mono text-base font-semibold text-[#1D6640]">{leftRecord.index}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#4B524C]">{leftRecord.category}</span>
              </div>
              <DocumentPreview record={leftRecord} compact onOpen={setActiveDocument} />
              <h3 className="font-[family-name:var(--font-lora)] text-2xl font-semibold">{leftRecord.title}</h3>
              <p className="text-sm leading-relaxed text-[#4B524C]">{leftRecord.description}</p>
              <div className="flex items-center justify-between border-t border-[#E8E4DA] pt-3 text-[10px]">
                <span className="font-mono font-medium uppercase tracking-[0.12em] text-[#1D6640]">AWAITING DOCUMENT UPLOAD</span>
              </div>
            </article>

            <div className="flex flex-col divide-y divide-[#E8E4DA] lg:col-span-7">
              {stackedRecords.map((record) => (
                <article
                  key={record.id}
                  id={`doc-${record.id}`}
                  className="scroll-mt-28 grid grid-cols-1 items-center gap-6 py-8 first:pt-0 last:pb-0 sm:grid-cols-12"
                >
                  <div className="sm:col-span-5">
                    <DocumentPreview record={record} compact onOpen={setActiveDocument} />
                  </div>
                  <div className="flex flex-col gap-3 sm:col-span-7">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-base font-semibold text-[#1D6640]">{record.index}</span>
                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#4B524C]">{record.category}</span>
                    </div>
                    <h3 className="font-[family-name:var(--font-lora)] text-2xl font-semibold">{record.title}</h3>
                    <p className="text-sm leading-relaxed text-[#4B524C]">{record.description}</p>
                    <div className="flex items-center justify-between border-t border-[#E8E4DA] pt-3 text-[10px]">
                      <span className="font-mono font-medium uppercase tracking-[0.12em] text-[#1D6640]">AWAITING DOCUMENT UPLOAD</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#1D6640] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-10 lg:py-24">
          <div className="flex flex-col gap-4 lg:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#DDE9DF]">{closingCta.eyebrow}</p>
            <h2 className="font-[family-name:var(--font-lora)] text-4xl font-semibold tracking-tight sm:text-5xl">{closingCta.title}</h2>
            <p className="max-w-2xl text-base leading-relaxed text-[#DDE9DF] sm:text-lg">{closingCta.description}</p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              href={closingCta.href}
              className="inline-flex items-center gap-3 bg-[#FCF9F2] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#20231F] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1D6640]"
            >
              <span>{closingCta.label}</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {activeDocument && (
        <DocumentViewer
          record={activeDocument}
          onClose={() => setActiveDocument(null)}
        />
      )}
    </div>
  );
}
