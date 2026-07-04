"use client";

import { useForm } from "react-hook-form";

type FormValues = {
  name: string;
  company?: string;
  email: string;
  project: string;
  message?: string;
};

function Field({ label, error, textarea, ...props }: any) {
  const Tag = textarea ? "textarea" : "input";
  return (
    <div className="relative mb-7 pt-6 sm:mb-8">
      <Tag
        {...props}
        placeholder=" "
        rows={textarea ? 2 : undefined}
        className="peer w-full resize-none border-b border-ink/20 bg-transparent py-2 font-grotesque text-base text-ink outline-none focus:border-ink"
      />
      <label
        htmlFor={props.id}
        className="pointer-events-none absolute left-0 top-6 text-base text-ink/50 transition-all duration-300
        peer-focus:-top-1 peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-[0.14em] peer-focus:text-ink
        peer-[:not(:placeholder-shown)]:-top-1 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.14em] peer-[:not(:placeholder-shown)]:text-ink/60"
      >
        {label}
      </label>
      <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-ink transition-transform duration-500 peer-focus:scale-x-100" />
      {error && <span className="absolute right-0 top-6 text-[11px] text-ink/70">{error}</span>}
    </div>
  );
}

export default function Enquiry() {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<FormValues>();

  const firstName = watch("name")?.split(" ")[0];

  const onSubmit = async (data: FormValues) => {
    // Wire this up to a real endpoint, e.g. POST /api/enquiry or a service like Resend/Formspree.
    await new Promise((r) => setTimeout(r, 900));
    console.log("Enquiry submitted:", data);
  };

  if (isSubmitSuccessful) {
    return (
      <div className="pt-6 sm:pt-10">
        <span className="mb-4 block font-typewriter text-[clamp(28px,5vw,48px)] leading-manuscript-tight tracking-manuscript-tight text-ink sm:mb-5">
          Received.
        </span>
        <p className="mb-6 max-w-[36ch] text-base leading-relaxed text-ink sm:mb-7 sm:text-lg">
          Thank you{firstName ? `, ${firstName}` : ""}. Your enquiry is with us — a partner will
          reply within two working days.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="border-b border-ink pb-0.5 font-grotesque text-sm tracking-[0.04em] text-ink"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <Field
        id="name"
        label="Full name"
        {...register("name", { required: "Please tell us who you are." })}
        error={errors.name?.message}
      />
      <Field id="company" label="Company / House" {...register("company")} />
      <Field
        id="email"
        label="Email"
        type="email"
        {...register("email", {
          required: "We'll need somewhere to reply.",
          pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "That address looks incomplete." },
        })}
        error={errors.email?.message}
      />
      <Field
        id="project"
        label="What are you building?"
        {...register("project", { required: "A sentence is plenty." })}
        error={errors.project?.message}
      />
      <Field id="message" label="Anything else (optional)" textarea {...register("message")} />

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 inline-flex w-full items-center justify-center gap-4 rounded-full bg-ink px-8 py-[16px] font-grotesque text-sm tracking-[0.04em] text-paper transition-colors hover:bg-black/80 disabled:opacity-60 sm:w-auto sm:py-[18px]"
      >
        <span>{isSubmitting ? "Sending…" : "Send enquiry"}</span>
        <svg width="24" height="10" viewBox="0 0 26 10" fill="none" aria-hidden="true">
          <path d="M0 5H24M24 5L20 1M24 5L20 9" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </button>
    </form>
  );
}
