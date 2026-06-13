import { Footer } from "@/components/ui/Footer";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import ToastNotification from "@/components/ui/ToastNotificaction";
import { BackgroundHero } from "@/components/welcome/BackgroundHero/BackgroundHero";
import { BenefitsOfUse } from "@/components/welcome/BenefitsOfUse";
import { Community } from "@/components/welcome/Community";
import { ForCompanies } from "@/components/welcome/ForCompanies";
import { OurAchievements } from "@/components/welcome/OurAchievements";
import { WhoWeAre } from "@/components/welcome/WhoWeAre";

export default async function HomePage() {
  return (
    <>
      <ScrollToTop />

      <BackgroundHero />

      <div className="pt-16 lg:pt-20">
        <WhoWeAre />
      </div>

      <div className="pt-16 lg:pt-20">
        <BenefitsOfUse />
      </div>

      <div className="pt-16 lg:pt-20">
        <Community />
      </div>

      <div className="pt-16 lg:pt-20">
        <ForCompanies />
      </div>

      <div className="pt-16 lg:pt-20 pb-10">
        <OurAchievements />
      </div>

      <Footer />

      <ToastNotification />
    </>
  );
}
