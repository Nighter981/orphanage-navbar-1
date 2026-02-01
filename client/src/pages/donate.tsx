import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  Copy,
  CreditCard,
  ShieldCheck,
  Wallet,
} from "lucide-react";

import OrphanageNavbar from "@/components/OrphanageNavbar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  phone: z
    .string()
    .min(7, "Please enter a valid phone number")
    .max(20, "Phone number is too long"),
  amount: z
    .string()
    .min(1, "Enter an amount")
    .refine((v) => !Number.isNaN(Number(v)) && Number(v) > 0, "Amount must be a number"),
  method: z.enum(["card", "crypto"], { required_error: "Choose a payment method" }),
});

type DonateFormValues = z.infer<typeof schema>;

type CryptoWallet = {
  id: string;
  label: string;
  chain: string;
  address: string;
};

const wallets: CryptoWallet[] = [
  {
    id: "usdt-trc20",
    label: "USDT",
    chain: "TRC20",
    address: "TQZq1aGmJt6b8tKf9xg2r3p4V5w6y7Z8Aa",
  },
  {
    id: "btc",
    label: "Bitcoin",
    chain: "BTC",
    address: "bc1q7l5v2g0z9p3x8k2m4n6c1v0b9a8s7d6f5g4h3j",
  },
  {
    id: "eth",
    label: "Ethereum",
    chain: "ERC20",
    address: "0x6A1eB6cF0e3a9d5b0A8c4E2d1F7C9a3B5D6E7F8A",
  },
];

function formatNaira(amount: number) {
  try {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `₦${amount.toFixed(0)}`;
  }
}

function buildReference() {
  const a = Math.random().toString(36).slice(2, 6).toUpperCase();
  const b = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `HHN-${a}${b}`;
}

export default function DonatePage() {
  const [open, setOpen] = useState(false);
  const [refCode] = useState(() => buildReference());
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const form = useForm<DonateFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      amount: "",
      method: "card",
    },
    mode: "onTouched",
  });

  const amountNumber = useMemo(() => {
    const raw = form.watch("amount");
    const n = Number(raw);
    return Number.isFinite(n) ? n : 0;
  }, [form]);

  const method = form.watch("method");

  const onSubmit = (values: DonateFormValues) => {
    setOpen(true);
    form.reset({ ...values, amount: values.amount });
  };

  const copyToClipboard = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((v) => (v === id ? null : v)), 900);
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-dvh app-bg" data-testid="page-donate">
      <OrphanageNavbar />

      <main className="mx-auto max-w-6xl px-4 py-10" data-testid="main-donate">
        <header className="space-y-3" data-testid="header-donate">
          <div
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground/80 shadow-sm"
            data-testid="badge-donate"
          >
            <ShieldCheck className="h-4 w-4 text-primary" />
            Donate
          </div>
          <h1
            className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
            data-testid="text-donate-title"
          >
            Support a child today
          </h1>
          <p
            className="max-w-2xl text-base leading-relaxed text-muted-foreground"
            data-testid="text-donate-subtitle"
          >
            Fill in your details and choose a payment method. This is a prototype: on submit we’ll
            show a confirmation message (no real payment is processed).
          </p>
        </header>

        <section className="mt-8 grid gap-4 lg:grid-cols-[1fr_0.9fr]" data-testid="section-donate">
          <div
            className="rounded-3xl border border-border bg-card p-6 shadow-sm app-noise"
            data-testid="card-donate-form"
          >
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="grid gap-4"
                data-testid="form-donate"
              >
                <div className="grid gap-4 sm:grid-cols-2" data-testid="grid-donate-top">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem data-testid="field-name">
                        <FormLabel data-testid="label-name">Full name</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="Your name"
                            autoComplete="name"
                            data-testid="input-name"
                          />
                        </FormControl>
                        <FormMessage data-testid="error-name" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem data-testid="field-phone">
                        <FormLabel data-testid="label-phone">Telephone</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="e.g. +234 80..."
                            inputMode="tel"
                            autoComplete="tel"
                            data-testid="input-phone"
                          />
                        </FormControl>
                        <FormMessage data-testid="error-phone" />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2" data-testid="grid-donate-mid">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem data-testid="field-email">
                        <FormLabel data-testid="label-email">Email</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            type="email"
                            placeholder="you@example.com"
                            autoComplete="email"
                            data-testid="input-email"
                          />
                        </FormControl>
                        <FormMessage data-testid="error-email" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="amount"
                    render={({ field }) => (
                      <FormItem data-testid="field-amount">
                        <FormLabel data-testid="label-amount">Amount (₦)</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            inputMode="numeric"
                            placeholder="5000"
                            data-testid="input-amount"
                          />
                        </FormControl>
                        <FormMessage data-testid="error-amount" />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="method"
                  render={({ field }) => (
                    <FormItem data-testid="field-method">
                      <FormLabel data-testid="label-method">Payment method</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          value={field.value}
                          className="grid gap-3 sm:grid-cols-2"
                          data-testid="radio-method"
                        >
                          <label
                            className={cn(
                              "flex cursor-pointer items-start gap-3 rounded-2xl border border-border bg-background/70 p-4 shadow-xs transition",
                              "hover:bg-muted/60",
                            )}
                            data-testid="option-card"
                          >
                            <RadioGroupItem value="card" data-testid="radio-card" />
                            <span className="grid gap-1">
                              <span className="inline-flex items-center gap-2 text-sm font-semibold" data-testid="text-card-title">
                                <CreditCard className="h-4 w-4 text-primary" />
                                Card / Bank
                              </span>
                              <span className="text-sm text-muted-foreground" data-testid="text-card-desc">
                                For the prototype, we’ll just confirm your pledge.
                              </span>
                            </span>
                          </label>

                          <label
                            className={cn(
                              "flex cursor-pointer items-start gap-3 rounded-2xl border border-border bg-background/70 p-4 shadow-xs transition",
                              "hover:bg-muted/60",
                            )}
                            data-testid="option-crypto"
                          >
                            <RadioGroupItem value="crypto" data-testid="radio-crypto" />
                            <span className="grid gap-1">
                              <span className="inline-flex items-center gap-2 text-sm font-semibold" data-testid="text-crypto-title">
                                <Wallet className="h-4 w-4 text-primary" />
                                Crypto
                              </span>
                              <span className="text-sm text-muted-foreground" data-testid="text-crypto-desc">
                                You’ll see wallet details in the confirmation.
                              </span>
                            </span>
                          </label>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage data-testid="error-method" />
                    </FormItem>
                  )}
                />

                <div className="pt-1" data-testid="row-submit">
                  <Button
                    type="submit"
                    className="w-full rounded-2xl"
                    data-testid="button-submit-donation"
                  >
                    Submit donation
                  </Button>
                </div>

                <p className="text-xs text-muted-foreground" data-testid="text-donate-disclaimer">
                  This is a mockup form (no payment is processed or stored).
                </p>
              </form>
            </Form>
          </div>

          <aside
            className="rounded-3xl border border-border bg-gradient-to-b from-muted/70 to-background p-6 shadow-sm"
            data-testid="card-donate-summary"
          >
            <div className="text-sm font-semibold" data-testid="text-summary-title">
              Donation summary
            </div>
            <div className="mt-3 grid gap-3" data-testid="grid-summary">
              <div className="rounded-2xl border border-border bg-background/70 px-4 py-3" data-testid="card-summary-amount">
                <div className="text-xs text-muted-foreground" data-testid="label-summary-amount">
                  Amount
                </div>
                <div className="font-serif text-2xl font-semibold" data-testid="text-summary-amount">
                  {amountNumber > 0 ? formatNaira(amountNumber) : "—"}
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-background/70 px-4 py-3" data-testid="card-summary-method">
                <div className="text-xs text-muted-foreground" data-testid="label-summary-method">
                  Method
                </div>
                <div className="text-sm font-semibold" data-testid="text-summary-method">
                  {method === "crypto" ? "Crypto" : "Card / Bank"}
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-background/70 px-4 py-3" data-testid="card-summary-ref">
                <div className="text-xs text-muted-foreground" data-testid="label-summary-ref">
                  Reference
                </div>
                <div className="flex items-center justify-between gap-3" data-testid="row-summary-ref">
                  <div className="font-mono text-sm" data-testid="text-summary-ref">
                    {refCode}
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard("ref", refCode)}
                    data-testid="button-copy-ref"
                  >
                    <Copy className="h-4 w-4" />
                    {copiedId === "ref" ? "Copied" : "Copy"}
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-5 text-xs text-muted-foreground" data-testid="text-summary-note">
              In a real setup, this would redirect to a secure payment page.
            </div>
          </aside>
        </section>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="rounded-3xl border-border shadow-lg" data-testid="dialog-confirm">
            <DialogHeader>
              <DialogTitle className="font-serif" data-testid="text-confirm-title">
                Thank you for your support
              </DialogTitle>
              <DialogDescription data-testid="text-confirm-desc">
                We’ve received your donation details. This is a prototype confirmation\u2014no real payment
                has been processed.
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-3" data-testid="section-confirm-body">
              <div className="rounded-2xl border border-border bg-muted/30 p-4" data-testid="card-confirm">
                <div className="flex items-start gap-3" data-testid="row-confirm-top">
                  <span
                    className="grid h-10 w-10 place-items-center rounded-2xl bg-primary/12"
                    data-testid="icon-confirm"
                  >
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold" data-testid="text-confirm-amount">
                      {amountNumber > 0 ? `${formatNaira(amountNumber)} pledge` : "Donation pledge"}
                    </div>
                    <div className="mt-0.5 text-xs text-muted-foreground" data-testid="text-confirm-ref">
                      Reference: <span className="font-mono">{refCode}</span>
                    </div>
                  </div>
                </div>
              </div>

              {method === "crypto" ? (
                <div className="grid gap-2" data-testid="section-confirm-crypto">
                  <div className="text-xs font-semibold uppercase tracking-wide text-foreground/70" data-testid="text-crypto-instructions">
                    Crypto details (prototype)
                  </div>
                  <div className="grid gap-2" data-testid="grid-wallets">
                    {wallets.map((w) => (
                      <div
                        key={w.id}
                        className="rounded-2xl border border-border bg-background/70 p-4"
                        data-testid={`card-wallet-${w.id}`}
                      >
                        <div className="flex items-center justify-between gap-3" data-testid={`row-wallet-${w.id}`}>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold" data-testid={`text-wallet-title-${w.id}`}>
                              {w.label} <span className="text-muted-foreground">({w.chain})</span>
                            </div>
                            <div className="mt-1 break-all font-mono text-xs text-foreground/80" data-testid={`text-wallet-address-${w.id}`}>
                              {w.address}
                            </div>
                          </div>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => copyToClipboard(w.id, w.address)}
                            data-testid={`button-copy-wallet-${w.id}`}
                          >
                            <Copy className="h-4 w-4" />
                            {copiedId === w.id ? "Copied" : "Copy"}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="text-xs text-muted-foreground" data-testid="text-crypto-note">
                    If you pay via crypto, include the reference code in your transfer note: <span className="font-mono">{refCode}</span>
                  </div>
                </div>
              ) : null}

              <div className="grid gap-2 sm:grid-cols-2" data-testid="row-confirm-actions">
                <Button
                  type="button"
                  className="w-full rounded-2xl"
                  onClick={() => setOpen(false)}
                  data-testid="button-close-confirm"
                >
                  Done
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full rounded-2xl"
                  onClick={() => {
                    setOpen(false);
                    form.reset();
                  }}
                  data-testid="button-new-donation"
                >
                  New donation
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}
