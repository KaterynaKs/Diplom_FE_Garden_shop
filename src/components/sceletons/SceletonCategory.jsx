import React from "react"
import ContentLoader from "react-content-loader"

const SceletonCategory = (props) => (
   <ContentLoader 
    speed={4}
    width={300}
    height={350}
    viewBox="0 0 300 400"
    backgroundColor="#deded3"
    foregroundColor="#ecebeb"
    {...props}
  >
    <rect x="40" y="0" rx="16" ry="16" width="300" height="350" />
  </ContentLoader>
)

export default SceletonCategory;