import { Suspense, useMemo, useState } from "react";
import { Await, useLoaderData } from "react-router-dom";

import SideBanner from "../Components/LandingpageComponents/Home/SideBanner";
import MainBanner from "../Components/LandingpageComponents/Home/MainBanner";
import AcademicCard from "../Components/LandingpageComponents/Home/AcademicCard";
import Mission from "../Components/LandingpageComponents/Home/Mission";
import Vision from "../Components/LandingpageComponents/Home/Vision";
import WhyChooseUs from "../Components/LandingpageComponents/Home/WhyChooseUs";
import Activities from "../Components/LandingpageComponents/Home/Activities";
import FAQSection from "../Components/LandingpageComponents/Home/FAQSection";
import RevealOnScroll from "../Components/LandingpageComponents/RevealOnScroll";
import HomeSidebar from "../Components/HomeSidebar";
import Footer from "../Components/Footer";
import LoginHeader from "../Components/LoginHeader";
import {
  AcademicProgramsSkeleton,
  MissionVisionSkeleton,
  WhyChooseUsVideoSkeleton,
  FaqSkeleton,
  ActivitiesSkeleton,
} from "../Components/LandingpageComponents/Home/LandingSkeletons.jsx";

import { Bus, GraduationCap } from "lucide-react";
import { optimizeCloudinaryImage } from "../lib/cloudinary.js";
import BackToTopButton from "../Components/BackToTopButton.jsx";
import Seo from "../Components/Seo.jsx";

const HomePage = () => {
  const { banner, acadprog, childact, missionvision, reasons, video, faqs } =
    useLoaderData();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // The hymn video and the reasons render side by side as two titled sections,
  // so wait for both streamed promises before replacing the combined skeleton.
  const whyChooseUsContent = useMemo(
    () => Promise.all([video, reasons]),
    [video, reasons],
  );

  return (
    <div className="flex h-full w-full flex-col">
      <Seo
        description="Grace Christian Academy nurtures joyful learners through faith, character, and meaningful discovery in Trece Martires, Cavite. Explore our academic programs, admission, tuition, and transportation services."
        image="/image/kinder.webp"
        path="/"
      />

      <LoginHeader onMenuToggle={() => setSidebarOpen(true)} />

      <HomeSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex w-full flex-col overflow-x-hidden">
        <div className="flex w-full justify-center bg-egg px-5 py-3 lg:px-6 lg:py-5">
          <div className="grid w-full max-w-7xl grid-cols-2 gap-2 lg:h-92.5 lg:grid-cols-[210px_minmax(0,1fr)_210px] lg:gap-3">
            <SideBanner
              image="/image/sb.webp"
              title="Transportation"
              subtitle="Services"
              icon={Bus}
              to="/transport"
              tilt="rotate-0"
              hoverTilt="hover:-rotate-3"
            />

            <MainBanner
              className="order-first col-span-2 lg:order-0 lg:col-span-1"
              schoolYear={banner?.school_year ?? ""}
              admissionStatus={banner?.enrollment_status ?? "Close"}
              title={banner?.banner_title ?? ""}
              quote={banner?.banner_quote ?? ""}
              backgroundImage={banner?.banner_image || "/image/kinder.webp"}
              schoolStart={banner?.school_start ?? ""}
            />

            <SideBanner
              image="/image/money.webp"
              title="Tuition"
              subtitle="& Fees"
              icon={GraduationCap}
              to="/tuitionfee"
              tilt="rotate-0"
              hoverTilt="hover:rotate-3"
            />
          </div>
        </div>

        {/* Academic Programs */}
        <RevealOnScroll>
          <div className="flex flex-col items-center pt-5 bg-egg">
            <div className="flex w-full max-w-full flex-col lg:gap-5">
              <div className="flex w-full justify-center">
                <h2 className="px-5 font-[SuperJoyful] uppercase text-parent-green text-lg leading-tight sm:text-xl md:text-4xl">
                  Academic Programs
                </h2>
              </div>

              <Suspense fallback={<AcademicProgramsSkeleton />}>
                <Await resolve={acadprog}>
                  {(programs) => (
                    <div className="no-scrollbar flex snap-x snap-mandatory justify-start gap-5 overflow-x-auto px-5 pt-5 pb-14 sm:justify-center sm:px-10">
                      <div className="grid w-max grid-flow-col auto-cols-[calc(100vw-2.5rem)] gap-5 sm:w-full sm:max-w-7xl sm:auto-cols-auto sm:grid-flow-row sm:grid-cols-2 lg:grid-cols-3">
                        {(programs ?? []).map((program, index) => (
                          <AcademicCard
                            key={program.program_id}
                            index={index}
                            card={{
                              program: program.grade_level_name,
                              ages: `${program.min_age}–${program.max_age}`,
                              description: program.description,
                            }}
                            image={optimizeCloudinaryImage(
                              program.image_url || "/image/nursery.webp",
                              800,
                            )}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </Await>
              </Suspense>
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={80}>
          <Suspense fallback={<ActivitiesSkeleton />}>
            <Await resolve={childact}>
              {(activities) => (
                <Activities
                  title=" ACTIVITY GALLERY"
                  activities={activities ?? []}
                />
              )}
            </Await>
          </Suspense>
        </RevealOnScroll>

        {/* Mission & Vision */}
        <RevealOnScroll delay={100}>
          <Suspense fallback={<MissionVisionSkeleton />}>
            <Await resolve={missionvision}>
              {(content) => (
                <div className="flex w-full flex-col">
                  <Mission
                    image="/image/bb.webp"
                    overlay="/image/90.webp"
                    label="Our Mission"
                    title={content?.mission_title ?? "Our Mission"}
                    description={content?.mission_body ?? ""}
                  />

                  <Vision
                    image="/image/nut.webp"
                    overlay="/image/123.webp"
                    label="Our Vision"
                    title={content?.vision_title ?? "Our Vision"}
                    description={content?.vision_body ?? ""}
                  />
                </div>
              )}
            </Await>
          </Suspense>
        </RevealOnScroll>

        {/* Why Parents Choose Us + Hymn Video */}
        <RevealOnScroll delay={120}>
          <Suspense fallback={<WhyChooseUsVideoSkeleton />}>
            <Await resolve={whyChooseUsContent}>
              {([videoContent, items]) => (
                <WhyChooseUs
                  title="WHY PARENTS CHOOSE US"
                  reasons={(items ?? []).map((item) => item.reasons)}
                  videoTitle={
                    videoContent?.video_title || "Grace Christian Academy Hymn"
                  }
                  videoSrc={videoContent?.videourl}
                />
              )}
            </Await>
          </Suspense>
        </RevealOnScroll>

        {/* FAQ */}
        <RevealOnScroll delay={140}>
          <Suspense fallback={<FaqSkeleton />}>
            <Await resolve={faqs}>
              {(items) => <FAQSection faqs={items ?? []} />}
            </Await>
          </Suspense>
        </RevealOnScroll>

        <Footer admissionStatus={banner?.enrollment_status ?? "Close"} />
      </div>
      <BackToTopButton />
    </div>
  );
};

export default HomePage;
