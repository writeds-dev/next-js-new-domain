import React from 'react'
import Hero from '@/components/Home/Home/page'
import FeatureItem from '@/components/Home/Invest/page'
import GlobalImpact from '@/components/Home/Tech/page'
import Course from '@/components/Home/Courses/page'
 const page = () => {
  return (
    <div>
      <Hero/>
      <FeatureItem/>
      <Course/>
      <GlobalImpact/>
    </div>
  )
}
export default page
