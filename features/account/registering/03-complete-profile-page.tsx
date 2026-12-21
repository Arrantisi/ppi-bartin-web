import { getProfileUser } from "@/server/data/users";
import CompleteProfileField from "./03-complete-profile-field";
import { OnboardingShell } from "./onboarding-shell";

const CompleteProfileOnboardingPage = async (): Promise<React.JSX.Element> => {
  const user = await getProfileUser();

  return (
    <OnboardingShell
      step={3}
      layout="wide"
      title="Lengkapi profil akademik kamu."
      description="Isi data studi dan profil dasar untuk menyelesaikan registrasi dan mulai mengakses Portal PPI Bartın."
    >
      <CompleteProfileField {...user} />
    </OnboardingShell>
  );
};

export default CompleteProfileOnboardingPage;
