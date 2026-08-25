import { HeroSection } from "@/components/hero-section"
import { ImageUpload } from "@/components/image-upload"
import { CategoryGuide } from "@/components/category-guide"
import { SmartSearch } from "@/components/smart-search"
import { BinColorCodes } from "@/components/bin-color-codes"
import { RecyclingFacts } from "@/components/recycling-facts"
import { ImpactCalculator } from "@/components/impact-calculator"
import { RecyclingQuiz } from "@/components/recycling-quiz"
import { RecyclingCentersMap } from "@/components/recycling-centers-map"
import { CollectionSchedule } from "@/components/collection-schedule"
import { UserProfile } from "@/components/user-profile"
import { DIYIdeas } from "@/components/diy-ideas"
import { CommunityForum } from "@/components/community-forum"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <ImageUpload />
      <SmartSearch />
      <CategoryGuide />
      <BinColorCodes />
      <RecyclingFacts />
      <ImpactCalculator />
      <RecyclingQuiz />
      <RecyclingCentersMap />
      <CollectionSchedule />
      <UserProfile />
      <DIYIdeas />
      <CommunityForum />
    </main>
  )
}
