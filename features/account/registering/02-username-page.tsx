import UpdateProfileField from "./02-username-field";
import { OnboardingShell } from "./onboarding-shell";

const UsernamePage = () => {
  return (
    <OnboardingShell
      step={2}
      layout="split"
      title="Buat username unik untuk akunmu."
      description="Username ini akan menjadi identitas profil kamu saat berinteraksi dan mengikuti kegiatan di Portal PPI Bartın."
    >
      <UpdateProfileField />
    </OnboardingShell>
  );
};

export default UsernamePage;
