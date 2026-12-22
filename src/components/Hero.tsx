import ScrollMediaExpansion from './ScrollMediaExpansion'

export default function Hero() {
  return (
    <section id="overview" className="hero">
      <ScrollMediaExpansion
        mediaType="video"
        mediaSrc="https://me7aitdbxq.ufs.sh/f/2wsMIGDMQRdYuZ5R8ahEEZ4aQK56LizRdfBSqeDMsmUIrJN1"
        posterSrc="https://cdn.21st.dev/assets/localized/5bb1be92440e920def3eb36ad5a610d609240616cd8b11c0effe6b92bcafe06e.jpg"
        bgImageSrc="https://me7aitdbxq.ufs.sh/f/2wsMIGDMQRdYMNjMlBUYHaeYpxduXPVNwf8mnFA61L7rkcoS"
        title="Immersive Video Experience"
        date="Cosmic Journey"
        scrollToExpand="Scroll to Expand Demo"
        textBlend
      >
      </ScrollMediaExpansion>
    </section>
  )
}