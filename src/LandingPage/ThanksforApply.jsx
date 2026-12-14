import React from 'react'
import ApplyingModal from '../Components/LandingpageComponents/Form/ApplyingModal'
import Seo from '../Components/Seo.jsx'

const ThanksforApply = () => {
  return (
    <div>
      <Seo title="Application Submitted" noindex path="/thanksforapply" />
      <ApplyingModal />
    </div>
  )
}

export default ThanksforApply