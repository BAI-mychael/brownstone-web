"use client";

import { FormEvent, useState } from "react";
import { submitLead } from "./actions/leads";
import EnterpriseServicesModule from "@/components/EnterpriseServicesModule";
import SecurityDebtCalculator from "@/components/SecurityDebtCalculator";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function Home() {
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Connection established. How can I assist with your infrastructure today?",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(
    null,
  );

  const handleChat = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!chatInput) return;
    const newMessages = [
      ...messages,
      { role: "user" as const, content: chatInput },
    ];
    setMessages(newMessages);
    setChatInput("");
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Request received. Analyzing VPC security parameters...",
        },
      ]);
      setIsTyping(false);
    }, 1000);
  };

  const handleAuditRequest = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    const formData = new FormData(e.currentTarget);
    const emailInput = formData.get("auditEmail") as string;
    const nameInput = formData.get("auditName") as string;
    const serviceInput = formData.get("serviceInterest") as string;
    const dateInput = formData.get("auditDate") as string;
    const timeInput = formData.get("auditTime") as string;
    const messageInput = formData.get("auditMessage") as string;
    let finalMessage = "";
    if (dateInput || timeInput) {
      finalMessage += `Requested Strategy Call: ${dateInput || "Any Day"} at ${timeInput || "Any Time"}\n\n`;
    }
    if (messageInput) {
      finalMessage += `Message:\n${messageInput}`;
    }
    const serverData = new FormData();
    serverData.append("email", emailInput);
    serverData.append("full_name", nameInput || "");
    serverData.append("service_interest", serviceInput || "audit");
    serverData.append("source", "homepage_audit");
    serverData.append(
      "message",
      finalMessage.trim() || "No additional message provided.",
    );
    if (formData.get("fax_number"))
      serverData.append("fax_number", formData.get("fax_number") as string);
    const response = await submitLead(serverData);
    if (!response.success) {
      setSubmitStatus("error");
    } else {
      setSubmitStatus("success");
      (e.target as HTMLFormElement).reset();
    }
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-neutral-50 font-sans text-neutral-700">
      {/* Navigation and existing sections remain unchanged... */}
      {/* (Insert your existing header and hero sections here) */}
      
      {/* NEW INTEGRATION SECTIONS */}
      <section className="max-w-7xl mx-auto py-20 px-8">
        <EnterpriseServicesModule />
      </section>

      <section className="max-w-7xl mx-auto py-10 px-8">
        <SecurityDebtCalculator />
      </section>

      {/* Existing Audit and Footer sections... */}
    </div>
  );
}