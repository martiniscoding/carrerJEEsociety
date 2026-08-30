"use client";

import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import type { JobRole } from "@prisma/client";
import { applicationSchema, type ApplicationFormValues } from "@/lib/validations/application";
import { submitApplication } from "@/lib/actions/application";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PersonalInfoSection } from "@/components/apply/form-sections/personal-info";
import { RoleSelectionSection } from "@/components/apply/form-sections/role-selection";
import { ResumeUploadSection } from "@/components/apply/form-sections/resume-upload";
import { MentorVerificationSection } from "@/components/apply/form-sections/mentor-verification";
import { MentorApplicationSection } from "@/components/apply/form-sections/mentor-application";
import { AboutSection } from "@/components/apply/form-sections/about";
import { ConsentSection } from "@/components/apply/form-sections/consent";
import { SuccessAnimation } from "@/components/apply/success-animation";
import { ArrowRight } from "lucide-react";

interface FormSection {
  id: string;
  title: string;
  description: string;
  content: React.ReactNode;
}

export function ApplicationForm({ roles, defaultRole }: { roles: JobRole[]; defaultRole?: string }) {
  const [submittedRole, setSubmittedRole] = useState<string | null>(null);

  const methods = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    mode: "onBlur",
    defaultValues: {
      role: defaultRole ?? "",
      consent: false,
      resumeUrl: "",
      iitCardUrl: "",
    },
  });

  const role = methods.watch("role");
  // "mentor" is the seeded slug for the role that requires IIT ID
  // verification — see MentorVerificationSection.
  const isMentorRole = role === "mentor";

  const onSubmit = async (values: ApplicationFormValues) => {
    const result = await submitApplication(values);

    if (!result.success) {
      if (result.fieldErrors) {
        for (const [field, message] of Object.entries(result.fieldErrors)) {
          methods.setError(field as keyof ApplicationFormValues, { message });
        }
      }
      toast.error(result.error ?? "Failed to submit application.");
      return;
    }

    const roleMeta = roles.find((r) => r.slug === values.role);
    setSubmittedRole(roleMeta?.title ?? values.role);
  };

  if (submittedRole) {
    return <SuccessAnimation roleTitle={submittedRole} />;
  }

  const sections: FormSection[] = [
    {
      id: "personal",
      title: "Personal Information",
      description: "Tell us a little about yourself.",
      content: <PersonalInfoSection />,
    },
    {
      id: "role",
      title: "Role Selection",
      description: "Which position are you applying for?",
      content: <RoleSelectionSection roles={roles} />,
    },
    {
      id: "about",
      title: "About You",
      description: "Tell us something about yourself in your own words.",
      content: <AboutSection />,
    },
    {
      id: "resume",
      title: "Resume",
      description: "Optional — but it helps us learn more about you.",
      content: <ResumeUploadSection />,
    },
  ];

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="flex flex-col gap-6">
        {sections.map((section, i) => (
          <motion.div
            key={section.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
          >
            <Card className="p-7 sm:p-8">
              <div className="mb-6">
                <h2 className="font-display text-xl font-semibold text-foreground">{section.title}</h2>
                <p className="mt-1 text-sm text-muted">{section.description}</p>
              </div>
              {section.content}
            </Card>
          </motion.div>
        ))}

        <AnimatePresence>
          {isMentorRole && (
            <>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <Card className="p-7 sm:p-8">
                  <div className="mb-6">
                    <h2 className="font-display text-xl font-semibold text-foreground">Mentor Details</h2>
                    <p className="mt-1 text-sm text-muted">Additional information required for mentor applications.</p>
                  </div>
                  <MentorApplicationSection />
                </Card>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <MentorVerificationSection />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <Card className="p-7 sm:p-8">
            <ConsentSection />
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.35 }}>
          <Button
            type="submit"
            size="lg"
            loading={methods.formState.isSubmitting}
            className="group w-full sm:w-auto"
          >
            {methods.formState.isSubmitting ? "Submitting..." : "Submit Application"}
            {!methods.formState.isSubmitting && (
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            )}
          </Button>
        </motion.div>
      </form>
    </FormProvider>
  );
}
