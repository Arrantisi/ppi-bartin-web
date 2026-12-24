import ValidateNameField from "./01-validate-name-field";
import { OnboardingShell } from "./onboarding-shell";

const ValidateNamePage = () => {
  return (
    <OnboardingShell
      step={1}
      layout="split"
      title="Verifikasi keanggotaan PPI Bartın."
      description="Cocokkan nomor öğrenci dan nama lengkap kamu dengan data pendaftaran anggota resmi PPI Bartın."
    >
      <ValidateNameField />
    </OnboardingShell>
  );
};

export default ValidateNamePage;
