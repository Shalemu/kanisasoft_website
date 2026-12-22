import React from 'react'
import Slider from './Slider'
import AboutSection from './AboutSection'
import StatsSection from './StatsSection'
import ProblemsSection from './ProblemsSection'
import SolutionsSection from './SolutionsSection'
import ChurchesSection from './ChurchesSection'
import WhySection from './WhySection'
import PricingSection from './PricingSection'
import StepsSection from './StepsSection'
import FaqSection from './FaqSection'
import CtaSection from './CtaSection'

import type { Package } from '@/common/lib/packages'

// KanisaSoft homepage — order follows "Maelezo ya Website ya KanisaSoft"
const Homepage = ({ packages }: { packages?: Package[] }) => {
    return (
        <>
            <Slider />           
            <AboutSection />      
            <StatsSection />      
            <ProblemsSection />   
            <SolutionsSection />  
            <ChurchesSection />   
            <WhySection />       
            <PricingSection packages={packages} /> 
            <StepsSection />      
            <FaqSection />        
            <CtaSection />       
        </>
    )
}

export default Homepage
