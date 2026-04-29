"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Heart, Users, CheckCircle, ExternalLink, QrCode, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";

export default function SupportPage() {
  const [customAmount, setCustomAmount] = useState("");
  const [showQR, setShowQR] = useState(false);

  const impactAreas = [
    {
      title: "Legal Aid Escrow",
      desc: "Funds are held securely for local NGOs to take legal action on unresolved civic issues.",
      icon: ScaleIcon,
    },
    {
      title: "Emergency Interventions",
      desc: "Immediate resource deployment for hazardous civic situations verified by the community.",
      icon: SirenIcon,
    },
    {
      title: "Volunteer Support",
      desc: "Providing tools and protection for proxy reporters and active citizens on the ground.",
      icon: Users,
    },
  ];

  const presetAmounts = [500, 1000, 5000];

  const handleDonate = () => {
    const amount = parseInt(customAmount) || 0;
    if (amount > 0) {
      if (typeof window !== 'undefined') {
        const currentTotal = parseInt(localStorage.getItem('vishwas_charity_total') || '0');
        localStorage.setItem('vishwas_charity_total', (currentTotal + amount).toString());
      }
      setShowQR(true);
    }
  };

  const getUpiUrl = () => {
    const amount = parseInt(customAmount) || 0;
    return `upi://pay?pa=shashank.s.shendre1@okhdfcbank&pn=Vishwas%20Charity&am=${amount}&cu=INR`;
  };

  return (
    <div className="min-h-screen bg-bg-main pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <Badge variant="accent" size="sm" className="mb-4">
            <Heart size={14} className="mr-1" /> Verified Charity
          </Badge>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Vishwas Charity Fund
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            100% of your donations go directly to our verified community programs, ensuring basic needs, education, and legal aid reach those who need it most.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 mb-16">
          {/* Left Column: Proof of Work */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-7 space-y-8"
          >
            <div>
              <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                <CheckCircle className="text-success" /> Proof of Work
              </h2>
              <p className="text-text-secondary mb-6">
                Your trust is our priority. Every rupee is accounted for and tracked transparently. Here is the recent impact made possible by citizens like you.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4">
                <Card variant="outline" className="overflow-hidden p-0 border-border group relative">
                  <div className="h-48 w-full relative overflow-hidden">
                    <Image 
                      src="/charity_food.png" 
                      alt="Food distribution in local community" 
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 bg-white">
                    <h3 className="font-bold text-text-primary mb-1">Community Food Drive</h3>
                    <p className="text-xs text-text-secondary">Distributed over 2,000 hot meals to verified underprivileged areas this month.</p>
                  </div>
                </Card>

                <Card variant="outline" className="overflow-hidden p-0 border-border group relative">
                  <div className="h-48 w-full relative overflow-hidden">
                    <Image 
                      src="/charity_education.png" 
                      alt="Education support for rural schools" 
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 bg-white">
                    <h3 className="font-bold text-text-primary mb-1">Rural Education Kit</h3>
                    <p className="text-xs text-text-secondary">Provided 500+ student kits and solar lamps to off-grid village schools.</p>
                  </div>
                </Card>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-6 pt-6 border-t border-border">
              {impactAreas.map((area, i) => {
                const Icon = area.icon;
                return (
                  <div key={i} className="flex flex-col gap-2">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-2">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-bold text-text-primary text-sm">{area.title}</h3>
                    <p className="text-xs text-text-secondary">{area.desc}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Donation Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-5"
          >
            <Card variant="solid" padding="lg" className="h-full border-accent/20 sticky top-24">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 text-accent mb-4">
                  <Heart size={32} />
                </div>
                <h2 className="text-2xl font-bold text-text-primary">Make a Contribution</h2>
                <p className="text-sm text-text-secondary mt-2">Safe, secure, and direct via Google Pay / UPI.</p>
              </div>
              
              <div className="grid grid-cols-3 gap-3 mb-6">
                {presetAmounts.map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setCustomAmount(amount.toString())}
                    className={`py-3 px-2 rounded-xl border text-center transition-all ${
                      customAmount === amount.toString()
                        ? "border-accent bg-accent/10 text-accent font-bold"
                        : "border-border bg-bg-surface hover:border-accent/50 text-text-primary"
                    }`}
                  >
                    ₹{amount}
                  </button>
                ))}
              </div>

              <div className="mb-6">
                <Input
                  type="number"
                  label="Enter Amount (₹)"
                  placeholder="e.g. 500"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                />
              </div>

              {!showQR ? (
                <Button 
                  size="lg" 
                  className="w-full relative overflow-hidden group" 
                  onClick={handleDonate}
                  disabled={!customAmount || parseInt(customAmount) <= 0}
                >
                  <span className="relative z-10 flex items-center">
                    Proceed to Donate {customAmount ? `₹${customAmount}` : ""} <QrCode size={18} className="ml-2" />
                  </span>
                </Button>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }} 
                  animate={{ opacity: 1, height: 'auto' }} 
                  className="border border-border rounded-xl p-6 bg-white flex flex-col items-center shadow-sm"
                >
                  <div className="flex items-center gap-2 text-success font-bold mb-4">
                    <ShieldCheck size={20} /> Safe Transfer Portal
                  </div>
                  <div className="p-3 bg-bg-surface rounded-xl border border-border mb-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(getUpiUrl())}`} 
                      alt="UPI QR Code" 
                      className="w-48 h-48"
                    />
                  </div>
                  <p className="text-sm font-medium text-text-primary mb-2">Scan with any UPI App</p>
                  <p className="text-xs text-text-secondary text-center mb-4">GPay, PhonePe, Paytm, or BHIM</p>
                  
                  <div className="flex gap-2 w-full">
                    <Button variant="outline" className="flex-1" onClick={() => setShowQR(false)}>Back</Button>
                    <Button className="flex-1" onClick={() => window.location.href = getUpiUrl()}>
                      Open App <ExternalLink size={16} className="ml-2" />
                    </Button>
                  </div>
                </motion.div>
              )}

              <div className="mt-6 p-4 bg-success/5 border border-success/20 rounded-xl flex items-start gap-3">
                <CheckCircle size={20} className="text-success shrink-0 mt-0.5" />
                <p className="text-xs text-text-secondary leading-relaxed">
                  Your donation is securely processed via direct UPI transfer to <strong>shashank.s.shendre1@okhdfcbank</strong>. 100% of funds are tracked for impact.
                </p>
              </div>
            </Card>
          </motion.div>
        </div>

      </div>
    </div>
  );
}

// Simple local icons since they might not be imported at top level
function ScaleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/>
      <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/>
      <path d="M7 21h10"/>
      <path d="M12 3v18"/>
      <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>
    </svg>
  );
}

function SirenIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 12a5 5 0 0 1 5-5v0a5 5 0 0 1 5 5v6H7v-6Z"/>
      <path d="M5 20.5a17.17 17.17 0 0 1 14 0"/>
      <path d="M12 2v1"/>
      <path d="M5 5l.5.5"/>
      <path d="M19 5l-.5.5"/>
    </svg>
  );
}
