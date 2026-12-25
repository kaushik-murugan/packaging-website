export type PrintOption = "PLAIN" | "1_COLOR" | "2_COLOR" | "FULL_CMYK";

export type FinishOption =
  | "NONE"
  | "MATTE"
  | "GLOSS"
  | "FOIL"
  | "GREASE_RESIST";

export type QuoteStatus =
  | "NEW"
  | "CONTACTED"
  | "QUOTED"
  | "REVISED"
  | "APPROVED"
  | "AWAITING_ADVANCE"
  | "PROOF_PENDING"
  | "IN_PRODUCTION"
  | "DISPATCHED"
  | "COMPLETED"
  | "CANCELLED"
  | "LOST";

export interface Category {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  imageUrl?: string;
  sortOrder: number;
  isActive: boolean;
}

export interface ProductVariant {
  id: string;
  productId: string;
  label: string;
  dimensions: string;
  gsmOptions: string[];
  minOrderQty?: number;
  isActive: boolean;
}

export interface ProductImage {
  url: string;
  alt: string;
  isPrimary?: boolean;
}

export interface Product {
  id: string;
  categoryId: string;
  categorySlug: string;
  name: string;
  slug: string;
  description: string;
  hsnCode?: string;
  minOrderQty: number;
  leadTimeDays: number;
  defaultMaterials: string[];
  defaultFinishes: string[];
  images: ProductImage[];
  variants: ProductVariant[];
  isFeatured: boolean;
  isActive: boolean;
}

export interface QuoteCartItem {
  localId: string;
  productId: string | null;
  productName: string;
  categorySlug?: string;
  sizeSelected: string;
  materialSelected: string;
  gsmSelected: string;
  printOption: PrintOption;
  finishOption: FinishOption;
  hasWindow: boolean;
  quantity: number;
  needsDesignHelp: boolean;
  artworkFilePath?: string;
  artworkFileName?: string;
}

export interface QuoteTrackResponse {
  quoteCode: string;
  status: QuoteStatus;
  businessName: string;
  createdAt: string;
  quoteValidUntil?: string;
  totalAmount?: number;
  quotePdfUrl?: string;
  proformaPdfUrl?: string;
  courierName?: string;
  trackingNumber?: string;
}
