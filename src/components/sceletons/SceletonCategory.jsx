import React from "react"
import ContentLoader from "react-content-loader"

const SceletonCategory = (props) => (
   <ContentLoader 
    speed={4}
    width={350}
    height={400}
    viewBox="0 0 300 400"
    backgroundColor="#deded3"
    foregroundColor="#ecebeb"
    {...props}
  >
    <rect x="56" y="14" rx="16" ry="16" width="150" height="221" />
  </ContentLoader>
)

export default SceletonCategory;