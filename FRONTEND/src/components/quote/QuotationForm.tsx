"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  Phone,
  Upload,
} from "lucide-react";
import {
  b2bEnquirySchema,
  type B2BEnquiryInput,
} from "@/lib/schemas/quote";
import { BRAND_CONTENT, PRODUCTS_PAGE_CONTENT } from "@/lib/constants/content";
import { PRODUCTS_CATALOG } from "@/lib/constants/products";
import { cn } from "@/lib/utils";

interface QuotationFormProps {
  defaultCategorySlug?: string;
  compact?: boolean;
  inline?: boolean;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

/**
 * Reusable B2B Quotation Enquiry Form.
 * Strictly honest: submits to the configured backend endpoint when available.
 * If the backend is not connected/reachable, clearly reports failure and
 * displays direct phone/email fallback — NEVER simulates a fake submission.
 */
export function QuotationForm({
  defaultCategorySlug,
  compact = false,
  inline = false,
}: QuotationFormProps) {
  const defaultProduct = PRODUCTS_CATALOG.find(
    (item) => item.slug === defaultCategorySlug
  );

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [submitState, setSubmitState] = useState<
    | { status: "idle" }
    | { status: "submitting" }
    | { status: "success"; message: string }
    | { status: "error"; message: string }
  >({ status: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<B2BEnquiryInput>({
    resolver: zodResolver(b2bEnquirySchema),
    defaultValues: {
      productCategory: defaultProduct?.name ?? "",
    },
  });

  async function onSubmit(data: B2BEnquiryInput) {
    setSubmitState({ status: "submitting" });

    if (!API_BASE_URL) {
      setSubmitState({
        status: "error",
        message: PRODUCTS_PAGE_CONTENT.quotation.offlineNoticeTitle,
      });
      return;
    }

    try {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined && value !== "") {
          formData.append(key, value);
        }
      });
      if (selectedFile) {
        formData.append("referenceDesign", selectedFile);
      }

      const response = await fetch(`${API_BASE_URL}/api/quotes`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setSubmitState({
        status: "success",
        message:
          "Your quotation enquiry has been received by our backend server. Our team will review your requirements and reach out shortly.",
      });
      reset();
      setSelectedFile(null);
    } catch {
      setSubmitState({
        status: "error",
        message: PRODUCTS_PAGE_CONTENT.quotation.offlineNoticeTitle,
      });
    }
  }

  const inputClass = cn(
    "w-full min-w-0 rounded-[6px] border border-light-outline-variant/85 px-3.5 py-2.5 font-body text-[14.5px] text-light-on-surface placeholder:text-light-on-surface-variant/65 focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 outline-none transition-colors",
    inline ? "bg-light-surface-container-low" : "bg-light-surface-container-lowest"
  );
  const labelClass =
    "font-label text-[13.5px] font-semibold text-light-on-surface";
  const errorClass = "font-body text-[12.5px] text-light-error mt-0.5";
  const OptionalFields = inline ? "details" : "div";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={cn(
        "rounded-[12px] bg-light-surface-container-lowest border border-light-outline-variant/65 flex flex-col",
        inline ? "gap-4 p-4 sm:p-5" : cn("gap-6", compact ? "p-6 sm:p-8" : "p-6 sm:p-10")
      )}
    >
      {/* Essential Mandatory Fields */}
      <div className={cn("grid grid-cols-1 sm:grid-cols-2", inline ? "gap-3" : "gap-5")}>
        <label className="flex flex-col gap-1.5">
          <span className={labelClass}>
            Full Name <span className="text-light-error">*</span>
          </span>
          <input
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            className={inputClass}
            {...register("fullName")}
          />
          {errors.fullName && (
            <span className={errorClass}>{errors.fullName.message}</span>
          )}
        </label>

        <label className="flex flex-col gap-1.5">
          <span className={labelClass}>
            Company Name <span className="text-light-error">*</span>
          </span>
          <input
            type="text"
            autoComplete="organization"
            placeholder="Your business or brand name"
            aria-invalid={Boolean(errors.companyName)}
            className={inputClass}
            {...register("companyName")}
          />
          {errors.companyName && (
            <span className={errorClass}>{errors.companyName.message}</span>
          )}
        </label>

        <label className="flex flex-col gap-1.5">
          <span className={labelClass}>
            Business Email <span className="text-light-error">*</span>
          </span>
          <input
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.businessEmail)}
            className={inputClass}
            {...register("businessEmail")}
          />
          {errors.businessEmail && (
            <span className={errorClass}>{errors.businessEmail.message}</span>
          )}
        </label>

        <label className="flex flex-col gap-1.5">
          <span className={labelClass}>
            Phone Number <span className="text-light-error">*</span>
          </span>
          <input
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91 XXXXX XXXXX"
            aria-invalid={Boolean(errors.phoneNumber)}
            className={inputClass}
            {...register("phoneNumber")}
          />
          {errors.phoneNumber && (
            <span className={errorClass}>{errors.phoneNumber.message}</span>
          )}
        </label>
      </div>

      {/* Packaging Details */}
      <div className={cn("grid grid-cols-1 sm:grid-cols-2", inline ? "gap-3" : "gap-5 border-t border-light-outline-variant/45 pt-2")}>
        <label className="flex flex-col gap-1.5">
          <span className={labelClass}>
            Product Category <span className="text-light-error">*</span>
          </span>
          <select
            aria-invalid={Boolean(errors.productCategory)}
            className={inputClass}
            {...register("productCategory")}
          >
            <option value="">Select a category</option>
            {PRODUCTS_CATALOG.map((product) => (
              <option key={product.id} value={product.name}>
                {product.name}
              </option>
            ))}
            <option value="Custom / Multiple Categories">
              Custom / Multiple Categories
            </option>
          </select>
          {errors.productCategory && (
            <span className={errorClass}>{errors.productCategory.message}</span>
          )}
        </label>

        <label className="flex flex-col gap-1.5">
          <span className={labelClass}>Required Quantity</span>
          <input
            type="text"
            placeholder="Estimated number of units (optional)"
            className={inputClass}
            {...register("requiredQuantity")}
          />
        </label>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className={labelClass}>Additional Requirements</span>
        <textarea
          rows={3}
          placeholder="Share any finishing ideas, delivery timeline, or special notes..."
          className={inputClass}
          {...register("additionalRequirements")}
        />
      </label>

      <OptionalFields>
        {inline && (
          <summary className="cursor-pointer rounded py-1 font-label text-sm font-semibold text-light-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">
            Add dimensions, print details, or artwork
          </summary>
        )}
        <div className={cn("grid grid-cols-1 sm:grid-cols-2", inline ? "mt-3 gap-3" : "gap-5")}>
          <label className="flex flex-col gap-1.5">
            <span className={labelClass}>Packaging Dimensions</span>
            <input
              type="text"
              placeholder="L × W × H (optional)"
              className={inputClass}
              {...register("packagingDimensions")}
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className={labelClass}>Material Preference</span>
            <input
              type="text"
              placeholder="e.g. Kraft, Ivory, Corrugated, or advise me"
              className={inputClass}
              {...register("materialPreference")}
            />
          </label>
          <label className="flex flex-col gap-1.5 sm:col-span-2">
            <span className={labelClass}>Printing Requirements</span>
            <input
              type="text"
              placeholder="e.g. Offset, UV, single/multi-color, interior print (optional)"
              className={inputClass}
              {...register("printingRequirements")}
            />
          </label>

          {/* Optional Reference Design Upload */}
          <div className="flex flex-col gap-2 sm:col-span-2">
            <span className={labelClass}>Upload Reference Design (optional)</span>
            <label className="flex items-center justify-between gap-4 px-4 py-3 rounded-[6px] border border-dashed border-light-outline-variant hover:border-light-primary bg-light-surface-container-low/55 cursor-pointer transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <Upload
                  className="w-4 h-4 text-light-primary shrink-0"
                  aria-hidden="true"
                />
                <span className="font-body text-[13.5px] text-light-on-surface-variant truncate">
                  {selectedFile
                    ? selectedFile.name
                    : "Attach PDF, AI, PNG, or JPG reference artwork"}
                </span>
              </div>
              <span className="font-label text-[12.5px] font-semibold text-light-primary shrink-0">
                Browse
              </span>
              <input
                type="file"
                accept=".pdf,.ai,.eps,.png,.jpg,.jpeg"
                className="sr-only"
                onChange={(event) => {
                  const file = event.target.files?.[0] ?? null;
                  setSelectedFile(file);
                }}
              />
            </label>
          </div>
        </div>
      </OptionalFields>

      {/* Feedback Banner */}
      {submitState.status === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 p-4 rounded-[8px] bg-light-secondary-container/60 border border-light-primary/30 text-light-on-secondary-container"
        >
          <CheckCircle2
            className="w-5 h-5 text-light-primary shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="font-body text-[14px] leading-[21px]">
            {submitState.message}
          </p>
        </div>
      )}

      {submitState.status === "error" && (
        <div
          role="alert"
          className="flex flex-col gap-3 p-4 rounded-[8px] bg-light-error-container/50 border border-light-error/30 text-light-on-error-container"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle
              className="w-5 h-5 text-light-error shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1">
              <strong className="font-label text-[14px] font-semibold">
                {submitState.message}
              </strong>
              <p className="font-body text-[13.5px] leading-[20px]">
                {PRODUCTS_PAGE_CONTENT.quotation.offlineNoticeBody}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 pl-7 text-[13.5px] font-label font-semibold">
            <a
              href={BRAND_CONTENT.phoneHref}
              className="inline-flex items-center gap-1.5 text-light-primary hover:underline tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              {BRAND_CONTENT.phoneDisplay}
            </a>
            <a
              href={BRAND_CONTENT.emailHref}
              className="inline-flex items-center gap-1.5 text-light-primary hover:underline break-all"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              {BRAND_CONTENT.email}
            </a>
          </div>
        </div>
      )}

      {/* Submit Row */}
      <div className={cn("flex flex-col justify-between gap-3 pt-2", !inline && "sm:flex-row sm:items-center sm:gap-4")}>
        <button
          type="submit"
          disabled={submitState.status === "submitting"}
          className="inline-flex items-center justify-center px-8 py-3.5 rounded-[8px] bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container disabled:opacity-60 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
        >
          {submitState.status === "submitting"
            ? PRODUCTS_PAGE_CONTENT.quotation.submittingLabel
            : PRODUCTS_PAGE_CONTENT.quotation.submitLabel}
        </button>

        <p className="font-body text-[12.5px] leading-[18px] text-light-on-surface-variant max-w-sm">
          {PRODUCTS_PAGE_CONTENT.quotation.disclaimer}
        </p>
      </div>
    </form>
  );
}
