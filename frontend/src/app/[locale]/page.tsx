import { Footer } from "@/components/ui/Footer";
import ToastNotification from "@/components/ui/ToastNotificaction";
import { WelcomeHeader } from "@/components/ui/headers/welcome/WelcomeHeader";
import { BackgroundHero } from "@/components/welcome/BackgroundHero/BackgroundHero";
import { BenefitsOfUse } from "@/components/welcome/BenefitsOfUse";
import { Community } from "@/components/welcome/Community";
import { ForCompanies } from "@/components/welcome/ForCompanies";
import { OurAchievements } from "@/components/welcome/OurAchievements";
import { WhoWeAre } from "@/components/welcome/WhoWeAre";

export default async function HomePage() {
  return (
    <>

      <WelcomeHeader />

      <BackgroundHero />

      <div id="nosotros" className="py-15 lg:py-20">
        <WhoWeAre />
      </div>

      <div id="beneficios" className="py-15 lg:py-20 bg-[#262626]">
        <BenefitsOfUse />
      </div>

      <div id="comunidad" className="py-15 lg:py-20">
        <Community />
      </div>

      <div id="empresas" className="py-15 lg:py-20 bg-[#262626]">
        <ForCompanies />
      </div>

      <div id="logros" className="py-15 lg:py-20">
        <OurAchievements />
      </div>

      <Footer isAuth={false}/>

      <ToastNotification />
    </>
  );
}
