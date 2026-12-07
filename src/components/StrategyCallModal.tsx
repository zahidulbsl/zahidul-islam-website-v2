import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  X,
  Target,
  Activity,
  TrendingUp,
  ShieldCheck,
  ChevronDown,
  Search,
  CheckCircle2,
  Loader2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import {
  PhoneInput,
  defaultCountries,
  parseCountry,
  type PhoneInputRefType,
} from "react-international-phone";
import "react-international-phone/style.css";
import { submitLead } from "../services/leadSubmission";

export interface ConsultationRequest {
  name: string;
  email: string;
  whatsappNumber: string;
  service: string;
  website: string;
  monthlyBudget: string;
  preferredDate: string;
  preferredTime: string;
  timezone: string;
  notes: string;
  honeypot?: string;
  formLoadedAt?: number;
}

interface StrategyCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: (request: ConsultationRequest) => void | Promise<void>;
}

const countries = defaultCountries.map(parseCountry);

const getCountryFlag = (iso2: string) =>
  String.fromCodePoint(
    ...Array.from(iso2.toUpperCase()).map((char) => 127397 + char.charCodeAt(0))
  );

const SESSION_PILLARS = [
  {
    number: "01",
    title: "Ad Spend & Campaign Review",
    description:
      "Pinpoint wasted clicks, targeting gaps, and quick wins across Google and Meta Ads.",
    icon: Target,
    tint: "bg-[#E0F2FE]/55 border-sky-200/80",
    iconColor: "text-sky-700",
  },
  {
    number: "02",
    title: "Conversion Tracking Check",
    description:
      "Verify GA4, Tag Manager, Meta Pixel, and CAPI accuracy across leads, calls, and sales.",
    icon: Activity,
    tint: "bg-[#ECFCCB]/60 border-lime-300/80",
    iconColor: "text-emerald-700",
  },
  {
    number: "03",
    title: "Actionable Next-Step Plan",
    description:
      "Walk away with clear, prioritized fixes tailored to your market, offer, and budget.",
    icon: TrendingUp,
    tint: "bg-[#FEF3C7]/60 border-amber-200/85",
    iconColor: "text-amber-700",
  },
];

const SERVICE_OPTIONS = [
  "Google Ads Management",
  "Meta Ads Management",
  "Google Shopping & eCommerce Ads",
  "Lead Generation Advertising",
  "GA4, GTM & Conversion Tracking",
  "Google Ads Audit & Optimization",
];

type FormFieldErrorKey = "name" | "email" | "service" | "projectDetails";

const normalizeOptionalWhatsapp = (raw: string, dialCode: string): string => {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  const digitsOnly = trimmed.replace(/\D/g, "");
  if (!digitsOnly) return "";
  if (dialCode && digitsOnly === dialCode) return "";
  return trimmed;
};

export function StrategyCallModal({
  isOpen,
  onClose,
  onSubmit,
}: StrategyCallModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<FormFieldErrorKey, string>>
  >({});
  const [honeypot, setHoneypot] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("us");
  const [isCountryOpen, setIsCountryOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    whatsappNumber: "",
    websiteUrl: "",
    service: SERVICE_OPTIONS[0],
    projectDetails: "",
  });

  const prefersReducedMotion = useReducedMotion();
  const [activePillarSlide, setActivePillarSlide] = useState(0);

  const modalRef = useRef<HTMLDivElement>(null);
  const pillarSliderRef = useRef<HTMLDivElement>(null);
  const formLoadedAtRef = useRef<number>(Date.now());
  const phoneRef = useRef<PhoneInputRefType>(null);
  const countryDropdownRef = useRef<HTMLDivElement>(null);
  const countryButtonRef = useRef<HTMLButtonElement>(null);
  const countrySearchInputRef = useRef<HTMLInputElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);
  const isCountryOpenRef = useRef(isCountryOpen);
  const isSubmittingRef = useRef(isSubmitting);
  const onCloseRef = useRef(onClose);

  isCountryOpenRef.current = isCountryOpen;
  isSubmittingRef.current = isSubmitting;
  onCloseRef.current = onClose;

  const handlePillarScroll = () => {
    const container = pillarSliderRef.current;
    if (!container) return;
    const cards = container.querySelectorAll<HTMLElement>(
      '[data-modal-pillar-card="true"]'
    );
    if (!cards.length) return;
    const paddingLeft = parseFloat(getComputedStyle(container).paddingLeft) || 0;
    const containerAnchor = container.getBoundingClientRect().left + paddingLeft;
    let closestIndex = 0;
    let minDiff = Infinity;
    cards.forEach((card, idx) => {
      const diff = Math.abs(card.getBoundingClientRect().left - containerAnchor);
      if (diff < minDiff) {
        minDiff = diff;
        closestIndex = idx;
      }
    });
    setActivePillarSlide(closestIndex);
  };

  const scrollToPillarSlide = (index: number) => {
    const container = pillarSliderRef.current;
    if (!container) return;
    const cards = container.querySelectorAll<HTMLElement>(
      '[data-modal-pillar-card="true"]'
    );
    const card = cards[index];
    if (card) {
      const paddingLeft = parseFloat(getComputedStyle(container).paddingLeft) || 0;
      const containerRect = container.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      const targetScrollLeft =
        container.scrollLeft + (cardRect.left - containerRect.left - paddingLeft);
      container.scrollTo({
        left: Math.max(0, targetScrollLeft),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
      setActivePillarSlide(index);
    }
  };

  const handlePillarKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollToPillarSlide(
        Math.min(activePillarSlide + 1, SESSION_PILLARS.length - 1)
      );
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToPillarSlide(Math.max(activePillarSlide - 1, 0));
    }
  };

  const filteredCountries = useMemo(() => {
    const query = countrySearch.trim().toLowerCase();
    const dialQuery = query.replace(/[\s+()-]/g, "");

    if (!query) return countries;

    return countries.filter(
      (country) =>
        country.name.toLowerCase().includes(query) ||
        country.iso2.toLowerCase().includes(query) ||
        country.dialCode.includes(dialQuery)
    );
  }, [countrySearch]);

  const activeCountry =
    countries.find((country) => country.iso2 === selectedCountry) ||
    countries.find((country) => country.iso2 === "us")!;

  // 1. BODY & BACKGROUND SCROLL LOCK + ESCAPE / FOCUS TRAP + CLEAN RE-OPEN STATE
  // Focus dialog container (never an input field) so screen readers announce the
  // dialog while letting visitors choose where to start.
  useEffect(() => {
    if (!isOpen) return;

    formLoadedAtRef.current = Date.now();
    previousActiveElementRef.current = document.activeElement as HTMLElement;
    setActivePillarSlide(0);
    setError("");
    setFieldErrors({});
    setIsCountryOpen(false);
    setSuccess((prevSuccess) => {
      if (prevSuccess) {
        setForm({
          name: "",
          email: "",
          whatsappNumber: "",
          websiteUrl: "",
          service: SERVICE_OPTIONS[0],
          projectDetails: "",
        });
      }
      return false;
    });
    if (pillarSliderRef.current) {
      pillarSliderRef.current.scrollLeft = 0;
    }
    requestAnimationFrame(() => {
      modalRef.current?.focus({ preventScroll: true });
    });

    const scrollY =
      window.scrollY ||
      window.pageYOffset ||
      document.documentElement.scrollTop;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    const originalHtmlOverflow = document.documentElement.style.overflow;
    const originalBodyOverflow = document.body.style.overflow;
    const originalBodyPosition = document.body.style.position;
    const originalBodyTop = document.body.style.top;
    const originalBodyWidth = document.body.style.width;
    const originalBodyPaddingRight = document.body.style.paddingRight;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();

        if (isCountryOpenRef.current) {
          setIsCountryOpen(false);
          requestAnimationFrame(() => {
            countryButtonRef.current?.focus();
          });
          return;
        }

        if (!isSubmittingRef.current) {
          onCloseRef.current();
        }
        return;
      }

      if (event.key === "Tab" && modalRef.current) {
        const focusableElements =
          modalRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          );

        if (focusableElements.length > 0) {
          const firstElement = focusableElements[0];
          const lastElement = focusableElements[focusableElements.length - 1];

          if (event.shiftKey) {
            if (document.activeElement === firstElement) {
              event.preventDefault();
              lastElement.focus();
            }
          } else {
            if (document.activeElement === lastElement) {
              event.preventDefault();
              firstElement.focus();
            }
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown, true);

    return () => {
      document.documentElement.style.overflow = originalHtmlOverflow;
      document.body.style.overflow = originalBodyOverflow;
      document.body.style.position = originalBodyPosition;
      document.body.style.top = originalBodyTop;
      document.body.style.width = originalBodyWidth;
      document.body.style.paddingRight = originalBodyPaddingRight;
      window.removeEventListener("keydown", handleKeyDown, true);
      window.scrollTo(0, scrollY);

      if (
        previousActiveElementRef.current &&
        typeof previousActiveElementRef.current.focus === "function"
      ) {
        previousActiveElementRef.current.focus();
      }
    };
  }, [isOpen]);

  // Close country dropdown when clicking outside
  useEffect(() => {
    if (!isCountryOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        countryDropdownRef.current &&
        !countryDropdownRef.current.contains(event.target as Node)
      ) {
        setIsCountryOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isCountryOpen]);

  // Focus search input when country dropdown opens
  useEffect(() => {
    if (!isCountryOpen) return;

    const searchFocusTimer = setTimeout(() => {
      countrySearchInputRef.current?.focus();
    }, 40);

    return () => {
      clearTimeout(searchFocusTimer);
    };
  }, [isCountryOpen]);

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
    if (
      field === "name" ||
      field === "email" ||
      field === "service" ||
      field === "projectDetails"
    ) {
      setFieldErrors((prev) => {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (error) setError("");
  };

  const handleCountrySelect = (iso2: string) => {
    setSelectedCountry(iso2);
    phoneRef.current?.setCountry(iso2 as never, {
      focusOnInput: true,
    });
    setIsCountryOpen(false);
    setCountrySearch("");
    requestAnimationFrame(() => {
      phoneRef.current?.focus();
    });
  };

  const validateForm = () => {
    const nextErrors: Partial<Record<FormFieldErrorKey, string>> = {};

    const trimmedName = form.name.trim();
    if (!trimmedName) {
      nextErrors.name = "Please enter your full name.";
    }

    const trimmedEmail = form.email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    if (!trimmedEmail) {
      nextErrors.email = "Please enter your email address.";
    } else if (!emailPattern.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!form.service.trim()) {
      nextErrors.service = "Please select a primary service needed.";
    }

    if (!form.projectDetails.trim()) {
      nextErrors.projectDetails = "Please share your project details.";
    }

    setFieldErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setError("");
      const firstErrorFieldId: Record<FormFieldErrorKey, string> = {
        name: "strategy-full-name",
        email: "strategy-email",
        service: "strategy-service",
        projectDetails: "strategy-project-details",
      };
      const firstKey = (
        ["name", "email", "service", "projectDetails"] as FormFieldErrorKey[]
      ).find((key) => Boolean(nextErrors[key]));
      if (firstKey) {
        requestAnimationFrame(() => {
          document.getElementById(firstErrorFieldId[firstKey])?.focus();
        });
      }
      return false;
    }

    return true;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;
    if (!validateForm()) return;

    try {
      setIsSubmitting(true);
      setError("");

      const requestPayload: ConsultationRequest = {
        name: form.name.trim(),
        email: form.email.trim(),
        whatsappNumber: normalizeOptionalWhatsapp(
          form.whatsappNumber,
          activeCountry.dialCode
        ),
        service: form.service.trim(),
        website: form.websiteUrl.trim(),
        monthlyBudget: "",
        preferredDate: "",
        preferredTime: "",
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
        notes: form.projectDetails.trim(),
        honeypot,
        formLoadedAt: formLoadedAtRef.current,
      };

      if (onSubmit) {
        await onSubmit(requestPayload);
      } else {
        await submitLead({
          source: "consultation_popup",
          fullName: requestPayload.name,
          email: requestPayload.email,
          whatsapp: requestPayload.whatsappNumber,
          websiteUrl: requestPayload.website,
          service: requestPayload.service,
          projectDetails: requestPayload.notes,
          honeypot: requestPayload.honeypot,
          formLoadedAt: requestPayload.formLoadedAt,
        });
      }

      setSuccess(true);
    } catch (err: unknown) {
      console.error("Consultation submission failed:", err);
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong while submitting. Please try again.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;
  if (typeof document === "undefined") return null;

  const inputClass =
    "zp-modal-field w-full h-[46px] px-3.5 text-base sm:text-sm text-[#09090B] placeholder:text-zinc-400";

  const labelClass =
    "block text-xs font-sans font-semibold text-[#09090B] mb-1.5";

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      aria-describedby="consultation-modal-description"
      className="fixed inset-0 z-[99999] flex items-center justify-center p-2.5 sm:p-5 md:p-6 overflow-hidden"
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-md cursor-pointer transition-opacity"
        onClick={() => {
          if (!isSubmitting) onClose();
        }}
        aria-label="Close consultation modal backdrop"
      />

      <style>{`
        .zp-modal-field,
        .zp-modal-phone {
          border: 1px solid #E4E4E7;
          border-radius: 12px;
          background: #FAFAFA;
          transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
          outline: none !important;
        }
        .zp-modal-field:hover,
        .zp-modal-phone:hover {
          border-color: #A1A1AA;
        }
        .zp-modal-field:focus,
        .zp-modal-field:focus-visible,
        .zp-modal-phone:focus-within {
          background: #FFFFFF;
          border-color: #09090B;
          box-shadow: 0 0 0 3px rgba(9, 9, 11, 0.08);
          outline: none !important;
        }
        .zp-modal-phone {
          position: relative;
          display: flex;
          align-items: center;
          width: 100%;
          height: 46px;
          padding: 0 12px;
        }
        .zp-modal-country-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          height: 32px;
          padding-right: 10px;
          border-right: 1px solid #E4E4E7;
          background: transparent;
          color: #09090B;
          cursor: pointer;
          flex-shrink: 0;
          outline: none !important;
        }
        .zp-modal-country-btn:focus,
        .zp-modal-country-btn:focus-visible {
          outline: none !important;
          box-shadow: none !important;
        }
        .zp-modal-phone .react-international-phone-input-container {
          flex: 1;
          min-width: 0;
          height: 44px;
          border: none !important;
          background: transparent !important;
        }
        .zp-modal-phone .react-international-phone-country-selector {
          display: none !important;
        }
        .zp-modal-phone .react-international-phone-input {
          width: 100%;
          height: 44px;
          padding: 0 0 0 10px !important;
          border: none !important;
          outline: none !important;
          background: transparent !important;
          color: #09090B !important;
          font-size: 16px !important;
          box-shadow: none !important;
        }
        @media (min-width: 640px) {
          .zp-modal-phone .react-international-phone-input {
            font-size: 14px !important;
          }
        }
        .zp-modal-phone .react-international-phone-input:focus,
        .zp-modal-phone .react-international-phone-input:focus-visible {
          outline: none !important;
          box-shadow: none !important;
        }
        .zp-modal-phone .react-international-phone-input::placeholder {
          color: #A1A1AA;
        }
        .zp-modal-country-popover {
          position: absolute;
          top: calc(100% + 6px);
          left: 0;
          z-index: 10050;
          width: 280px;
          max-width: calc(100vw - 36px);
          padding: 8px;
          border: 1px solid #E4E4E7;
          border-radius: 16px;
          background: #FFFFFF;
          box-shadow: 0 20px 45px -10px rgba(9, 9, 11, 0.18);
          outline: none !important;
        }
        .zp-modal-country-search {
          display: flex;
          align-items: center;
          height: 36px;
          margin-bottom: 6px;
          padding: 0 10px;
          border: 1px solid #E4E4E7;
          border-radius: 10px;
          background: #FAFAFA;
          color: #52525B;
          transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
        }
        .zp-modal-country-search:hover {
          border-color: #A1A1AA;
        }
        .zp-modal-country-search:focus-within {
          background: #FFFFFF;
          border-color: #09090B;
          box-shadow: 0 0 0 3px rgba(9, 9, 11, 0.08);
        }
        .zp-modal-country-search input {
          width: 100%;
          height: 32px;
          padding: 0 8px;
          border: none;
          outline: none !important;
          box-shadow: none !important;
          background: transparent;
          color: #09090B;
          font-size: 12px;
        }
        .zp-modal-country-search input:focus,
        .zp-modal-country-search input:focus-visible {
          outline: none !important;
          box-shadow: none !important;
        }
        .zp-modal-country-list {
          height: 205px;
          overflow-y: auto;
          overscroll-behavior: contain;
        }
        .zp-modal-country-option {
          display: flex;
          align-items: center;
          width: 100%;
          gap: 8px;
          padding: 7px 10px;
          border-radius: 8px;
          background: transparent;
          color: #27272A;
          text-align: left;
          font-size: 12px;
          cursor: pointer;
          outline: none !important;
        }
        .zp-modal-country-option:hover,
        .zp-modal-country-option:focus-visible {
          background: #F4F4F5;
          outline: none !important;
        }
        .zp-modal-country-option.active,
        .zp-modal-country-option.active:hover,
        .zp-modal-country-option.active:focus-visible {
          background: #09090B;
          color: #FFFFFF;
          font-weight: 600;
          outline: none !important;
        }
      `}</style>

      {/* Editorial Strategy Session Modal Container */}
      <motion.div
        ref={modalRef}
        tabIndex={-1}
        initial={
          prefersReducedMotion
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 16, scale: 0.98 }
        }
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.26,
          ease: [0.22, 1, 0.36, 1],
        }}
        data-lenis-prevent="true"
        onWheel={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-5xl max-h-[94dvh] sm:max-h-[90vh] flex flex-col rounded-[24px] sm:rounded-[30px] bg-white text-[#09090B] border border-zinc-200 shadow-[0_32px_90px_rgba(0,0,0,0.65)] overflow-hidden overscroll-contain focus:outline-none"
      >
        {/* ===================================================================
            1. STICKY ARCHITECTURAL TOP BAR (Matches Case Study & Service Modals)
        =================================================================== */}
        <div className="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-8 py-3 sm:py-3.5 bg-[#090B10] text-white border-b border-white/10 z-20">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 font-mono text-[11px] font-bold text-emerald-300 shrink-0">
              <Sparkles className="w-3 h-3" />
              <span>1:1 Strategy Call</span>
            </span>
            <span className="font-serif italic text-xs sm:text-sm text-zinc-300 truncate hidden sm:inline">
              Zahidul Islam · Google Ads, Meta Ads &amp; Tracking
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close strategy call modal"
            title="Close (Esc)"
            className="w-9 h-9 rounded-full bg-white/[0.08] hover:bg-white text-zinc-200 hover:text-[#09090B] border border-white/15 flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ===================================================================
            2. SCROLLABLE TWO-COLUMN EDITORIAL BODY
        =================================================================== */}
        <div
          data-lenis-prevent="true"
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* ---------------------------------------------------------------
                LEFT COLUMN (5 COLS): EDITORIAL CONSULTATION BRIEFING
            --------------------------------------------------------------- */}
            <div className="lg:col-span-5 min-w-0 bg-[#FAFAFA] border-b lg:border-b-0 lg:border-r border-zinc-200/90 p-5 sm:p-7 lg:p-8 flex flex-col justify-between">
              <div className="space-y-5 min-w-0">
                {/* Consultant Identity Card */}
                <div className="flex items-center gap-3.5 pb-4 border-b border-zinc-200/80">
                  <div className="relative shrink-0">
                    <img
                      src="/assets/zahidul-Illustration.webp"
                      alt="Zahidul Islam - Performance Marketing & Conversion Tracking Specialist"
                      width={52}
                      height={52}
                      loading="lazy"
                      decoding="async"
                      className="w-12 h-12 sm:w-13 sm:h-13 rounded-2xl object-cover object-top border border-zinc-200 shadow-2xs bg-zinc-900"
                    />
                    <span
                      title="Available for consultation"
                      className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-[#FAFAFA]"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-display font-bold text-base text-[#09090B]">
                        Zahidul Islam
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/90 font-mono text-[10px] font-semibold text-emerald-800">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Available
                      </span>
                    </div>
                    <p className="text-xs font-mono text-zinc-500 mt-0.5 truncate">
                      Google Ads, Meta Ads &amp; Tracking · 5+ Yrs Exp
                    </p>
                  </div>
                </div>

                {/* Editorial Headline & Description */}
                <div>
                  <h2
                    id="consultation-modal-title"
                    className="font-display font-bold text-[1.45rem] sm:text-[28px] text-[#09090B] tracking-[-0.025em] leading-[1.12]"
                  >
                    <span className="block">Review Your Ads.</span>
                    <span className="block mt-0.5 font-serif italic font-normal text-[#09090B]">
                      Leave With a Clear Plan.
                    </span>
                  </h2>

                  <p
                    id="consultation-modal-description"
                    className="mt-2.5 text-[13px] sm:text-sm text-zinc-600 leading-[1.6]"
                  >
                    A direct 1-on-1 call to review your Google or Meta Ads,
                    check your GA4/GTM tracking, and outline practical next
                    steps for your budget.
                  </p>
                </div>

                {/* 3 Soft Pastel Consultation Value Cards (Mobile: Swipe Carousel, Tablet/Desktop: Vertical Stack) */}
                <div className="min-w-0">
                  <div
                    ref={pillarSliderRef}
                    onScroll={handlePillarScroll}
                    onKeyDown={handlePillarKeyDown}
                    tabIndex={0}
                    role="region"
                    aria-roledescription="carousel"
                    aria-label="What we cover during your strategy call"
                    data-testid="modal-pillars-carousel"
                    className="
                      flex md:block md:space-y-2.5
                      overflow-x-auto md:overflow-x-visible
                      snap-x snap-mandatory md:snap-none
                      scroll-pl-5 sm:scroll-pl-7 md:scroll-pl-0
                      gap-3 md:gap-0
                      -mx-5 px-5 sm:-mx-7 sm:px-7 md:mx-0 md:px-0
                      scrollbar-none
                      slider-touch-track
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B]/30 rounded-2xl
                    "
                  >
                    {SESSION_PILLARS.map((pillar) => {
                      const Icon = pillar.icon;
                      return (
                        <div
                          key={pillar.number}
                          data-modal-pillar-card="true"
                          className={`w-[84%] max-w-[304px] shrink-0 snap-start md:w-auto md:max-w-none md:shrink rounded-2xl ${pillar.tint} border p-3.5 sm:p-4 transition-all`}
                        >
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-xl bg-white/95 border border-black/8 flex items-center justify-center shrink-0 shadow-2xs">
                              <Icon className={`w-4 h-4 ${pillar.iconColor}`} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <h3 className="font-display font-bold text-xs sm:text-sm text-[#09090B]">
                                  {pillar.title}
                                </h3>
                                <span className="font-mono text-[10px] font-semibold text-zinc-500 shrink-0 tabular-nums">
                                  {pillar.number}
                                </span>
                              </div>
                              <p className="mt-1 text-xs text-zinc-600 leading-relaxed">
                                {pillar.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Mobile-Only Swipe Pagination Indicators (below 768px) */}
                  <div
                    data-testid="modal-pillars-pagination"
                    className="md:hidden pt-3 flex items-center justify-between px-0.5"
                  >
                    <div className="flex items-center gap-1.5 font-mono text-[10.5px] text-zinc-600">
                      <span className="font-bold text-[#09090B] tabular-nums">
                        0{activePillarSlide + 1}
                      </span>
                      <span aria-hidden="true">/</span>
                      <span className="tabular-nums">
                        0{SESSION_PILLARS.length}
                      </span>
                      <span className="ml-1 text-zinc-500">· Swipe</span>
                    </div>

                    <div
                      className="flex items-center gap-1"
                      role="tablist"
                      aria-label="Session highlights pagination"
                    >
                      {SESSION_PILLARS.map((pillar, i) => (
                        <button
                          key={pillar.number}
                          type="button"
                          role="tab"
                          onClick={() => scrollToPillarSlide(i)}
                          aria-label={`View ${pillar.title}`}
                          aria-selected={activePillarSlide === i}
                          className="p-2 -m-1 cursor-pointer flex items-center justify-center"
                        >
                          <span
                            className={`block h-1.5 rounded-full transition-all duration-300 ${
                              activePillarSlide === i
                                ? "w-5 bg-[#09090B]"
                                : "w-1.5 bg-zinc-300"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Verified Track Record Strip */}
              <div className="mt-5 pt-4 border-t border-zinc-200/80 flex items-center justify-between gap-2 text-[11px] font-mono text-zinc-600">
                <span>$22M+ Ad Spend Managed</span>
                <span className="text-zinc-300">•</span>
                <span>300+ Tracking Setups</span>
              </div>
            </div>

            {/* ---------------------------------------------------------------
                RIGHT COLUMN (7 COLS): CLEAN CONSULTATION REQUEST FORM
            --------------------------------------------------------------- */}
            <div className="lg:col-span-7 bg-white p-5 sm:p-7 lg:p-9 flex flex-col justify-between">
              {success ? (
                <div className="my-auto py-10 sm:py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <h3 className="font-display font-bold text-2xl text-[#09090B] tracking-tight">
                    Strategy Call Requested
                  </h3>

                  <p className="text-sm text-zinc-600 max-w-md mx-auto leading-relaxed">
                    Thanks,{" "}
                    <strong className="text-[#09090B]">{form.name}</strong>.
                    I&apos;ll review your details and reply to{" "}
                    <strong className="text-emerald-700">{form.email}</strong>{" "}
                    within 24 hours to confirm a time for our call.
                  </p>

                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={onClose}
                      className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#09090B] hover:bg-zinc-800 text-white text-xs sm:text-sm font-sans font-semibold transition-colors cursor-pointer"
                    >
                      <span>Close</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  noValidate
                  onSubmit={handleSubmit}
                  data-clarity-mask="true"
                  className="relative h-full flex flex-col justify-between gap-5"
                >
                  <div
                    aria-hidden="true"
                    className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden opacity-0 pointer-events-none"
                  >
                    <label htmlFor="strategy-company-fax">
                      Leave this field blank
                    </label>
                    <input
                      id="strategy-company-fax"
                      name="company_fax"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>
                  <div className="space-y-4">
                    {/* Form Header */}
                    <div className="flex flex-wrap items-start justify-between gap-2.5 pb-4 border-b border-zinc-200/80">
                      <div>
                        <h3 className="font-display font-bold text-lg sm:text-xl text-[#09090B] tracking-tight">
                          Request Your Free Strategy Call
                        </h3>
                        <p className="text-xs sm:text-[13px] text-zinc-500 mt-1">
                          Share a few details below so I can review your setup
                          beforehand.
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-100 border border-zinc-200/80 font-mono text-[11px] font-medium text-zinc-700 shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Replies within 24h
                      </span>
                    </div>

                    {error && (
                      <div
                        role="alert"
                        className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium leading-relaxed"
                      >
                        {error}
                      </div>
                    )}

                    {/* Row 1: Field 1 (Full Name *) & Field 2 (Email Address *) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                      <div>
                        <label
                          htmlFor="strategy-full-name"
                          className={labelClass}
                        >
                          Full Name <span className="text-emerald-600">*</span>
                        </label>
                        <input
                          id="strategy-full-name"
                          type="text"
                          autoComplete="name"
                          placeholder="e.g., Alex Morgan"
                          value={form.name}
                          onChange={(e) => updateField("name", e.target.value)}
                          aria-invalid={Boolean(fieldErrors.name)}
                          aria-describedby={
                            fieldErrors.name
                              ? "strategy-full-name-error"
                              : undefined
                          }
                          className={`${inputClass} ${
                            fieldErrors.name
                              ? "!border-rose-500 !bg-rose-50/40"
                              : ""
                          }`}
                          required
                        />
                        {fieldErrors.name && (
                          <p
                            id="strategy-full-name-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-rose-600"
                          >
                            {fieldErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="strategy-email" className={labelClass}>
                          Email Address{" "}
                          <span className="text-emerald-600">*</span>
                        </label>
                        <input
                          id="strategy-email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@company.com"
                          value={form.email}
                          onChange={(e) => updateField("email", e.target.value)}
                          aria-invalid={Boolean(fieldErrors.email)}
                          aria-describedby={
                            fieldErrors.email
                              ? "strategy-email-error"
                              : undefined
                          }
                          className={`${inputClass} ${
                            fieldErrors.email
                              ? "!border-rose-500 !bg-rose-50/40"
                              : ""
                          }`}
                          required
                        />
                        {fieldErrors.email && (
                          <p
                            id="strategy-email-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-rose-600"
                          >
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Row 2: Field 3 (WhatsApp Number (Optional)) & Field 4 (Website / Store URL (Optional)) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                      <div>
                        <label
                          htmlFor="strategy-whatsapp"
                          className={labelClass}
                        >
                          WhatsApp Number{" "}
                          <span className="text-zinc-400 font-normal">
                            (Optional)
                          </span>
                        </label>
                        <div className="zp-modal-phone" ref={countryDropdownRef}>
                          <button
                            ref={countryButtonRef}
                            type="button"
                            className="zp-modal-country-btn"
                            onClick={() => {
                              setIsCountryOpen((prev) => !prev);
                              setCountrySearch("");
                            }}
                            aria-label="Select country calling code"
                            aria-expanded={isCountryOpen}
                          >
                            <span className="text-base leading-none">
                              {getCountryFlag(activeCountry.iso2)}
                            </span>
                            <ChevronDown size={13} className="text-zinc-500" />
                          </button>

                          {isCountryOpen && (
                            <div
                              className="zp-modal-country-popover"
                              onWheel={(e) => e.stopPropagation()}
                              onTouchMove={(e) => e.stopPropagation()}
                            >
                              <div className="zp-modal-country-search">
                                <Search
                                  size={14}
                                  className="shrink-0 text-zinc-400"
                                />
                                <input
                                  ref={countrySearchInputRef}
                                  type="text"
                                  value={countrySearch}
                                  onChange={(e) =>
                                    setCountrySearch(e.target.value)
                                  }
                                  placeholder="Search country or code..."
                                  aria-label="Search countries or calling codes"
                                />
                              </div>

                              <div className="zp-modal-country-list">
                                {filteredCountries.length > 0 ? (
                                  filteredCountries.map((country) => (
                                    <button
                                      key={country.iso2}
                                      type="button"
                                      className={`zp-modal-country-option ${
                                        selectedCountry === country.iso2
                                          ? "active"
                                          : ""
                                      }`}
                                      onClick={() =>
                                        handleCountrySelect(country.iso2)
                                      }
                                    >
                                      <span>{getCountryFlag(country.iso2)}</span>
                                      <span className="flex-1 truncate">
                                        {country.name}
                                      </span>
                                      <span className="font-mono text-[11px] opacity-70">
                                        +{country.dialCode}
                                      </span>
                                    </button>
                                  ))
                                ) : (
                                  <div className="p-3 text-center text-xs text-zinc-500">
                                    No country found.
                                  </div>
                                )}
                              </div>
                            </div>
                          )}

                          <PhoneInput
                            ref={phoneRef}
                            defaultCountry="us"
                            value={form.whatsappNumber}
                            onChange={(value, meta) => {
                              updateField("whatsappNumber", value);
                              if (meta?.country?.iso2) {
                                setSelectedCountry(meta.country.iso2);
                              }
                            }}
                            inputProps={{ id: "strategy-whatsapp" }}
                            placeholder="Phone or WhatsApp number"
                            forceDialCode
                            hideDropdown
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="strategy-website"
                          className={labelClass}
                        >
                          Website / Store URL{" "}
                          <span className="text-zinc-400 font-normal">
                            (Optional)
                          </span>
                        </label>
                        <input
                          id="strategy-website"
                          type="text"
                          autoComplete="url"
                          placeholder="https://yourwebsite.com"
                          value={form.websiteUrl}
                          onChange={(e) =>
                            updateField("websiteUrl", e.target.value)
                          }
                          className={inputClass}
                        />
                      </div>
                    </div>

                    {/* Row 3: Field 5 (Primary Service Needed) */}
                    <div>
                      <label
                        htmlFor="strategy-service"
                        className={labelClass}
                      >
                        Primary Service Needed
                      </label>
                      <div className="relative">
                        <select
                          id="strategy-service"
                          value={form.service}
                          onChange={(e) =>
                            updateField("service", e.target.value)
                          }
                          aria-invalid={Boolean(fieldErrors.service)}
                          aria-describedby={
                            fieldErrors.service
                              ? "strategy-service-error"
                              : undefined
                          }
                          className={`${inputClass} pr-10 font-medium appearance-none cursor-pointer ${
                            fieldErrors.service ? "!border-rose-500" : ""
                          }`}
                        >
                          {SERVICE_OPTIONS.map((service) => (
                            <option key={service} value={service}>
                              {service}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                      </div>
                      {fieldErrors.service && (
                        <p
                          id="strategy-service-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-600"
                        >
                          {fieldErrors.service}
                        </p>
                      )}
                    </div>

                    {/* Row 4: Field 6 (Project Details *) */}
                    <div>
                      <label
                        htmlFor="strategy-project-details"
                        className={labelClass}
                      >
                        Project Details{" "}
                        <span className="text-emerald-600">*</span>
                      </label>
                      <textarea
                        id="strategy-project-details"
                        rows={4}
                        placeholder="Share your goals, current ad spend, or what you'd like to fix..."
                        value={form.projectDetails}
                        onChange={(e) =>
                          updateField("projectDetails", e.target.value)
                        }
                        aria-invalid={Boolean(fieldErrors.projectDetails)}
                        aria-describedby={
                          fieldErrors.projectDetails
                            ? "strategy-project-details-error"
                            : undefined
                        }
                        className={`zp-modal-field w-full p-3.5 text-base sm:text-sm text-[#09090B] placeholder:text-zinc-400 resize-y min-h-[108px] sm:min-h-[118px] leading-relaxed ${
                          fieldErrors.projectDetails
                            ? "!border-rose-500 !bg-rose-50/40"
                            : ""
                        }`}
                        required
                      />
                      {fieldErrors.projectDetails && (
                        <p
                          id="strategy-project-details-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-600"
                        >
                          {fieldErrors.projectDetails}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Primary Action Footer */}
                  <div className="pt-4 border-t border-zinc-200/80 space-y-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group w-full inline-flex items-center justify-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-xl bg-[#09090B] hover:bg-zinc-800 disabled:opacity-60 text-white font-sans font-semibold text-sm tracking-[-0.005em] shadow-[0_14px_30px_-10px_rgba(9,9,11,0.38)] transition-all duration-200 motion-safe:hover:-translate-y-0.5 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending Request...</span>
                        </>
                      ) : (
                        <>
                          <span>Book My Free Strategy Call</span>
                          <ArrowRight className="w-4 h-4 text-lime-400 transition-transform group-hover:translate-x-1" />
                        </>
                      )}
                    </button>

                    <div className="flex items-center justify-center gap-1.5 text-[11.5px] text-zinc-500 text-center">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>
                        100% confidential. No sales pitch - just honest feedback.
                      </span>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>,
    document.body
  );
}

export default StrategyCallModal;
