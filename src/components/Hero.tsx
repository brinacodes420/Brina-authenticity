import ScrollMediaExpansion from './ScrollMediaExpansion'

export default function Hero() {
  return (
    <section id="overview" className="hero hero--media-expansion">
      <ScrollMediaExpansion
        imageSrc="/images/Dreamy.png"
        bgImageSrc="https://cdn.21st.dev/assets/localized/5bb1be92440e920def3eb36ad5a610d609240616cd8b11c0effe6b92bcafe06e.jpg"
        bgVideoSrc="https://me7aitdbxq.ufs.sh/f/2wsMIGDMQRdYuZ5R8ahEEZ4aQK56LizRdfBSqeDMsmUIrJN1"
        title={'Turning ideas into\ndigital experiences.'}
        eyebrow="𝐁𝐞𝐲𝐨𝐧𝐝 𝐭𝐡𝐞 𝐨𝐫𝐝𝐢𝐧𝐚𝐫𝐲"
        tagline="𝐁𝐮𝐢𝐥𝐭 𝐭𝐨 𝐬𝐨𝐥𝐯𝐞. 𝐃𝐞𝐬𝐢𝐠𝐧𝐞𝐝 𝐭𝐨 𝐥𝐚𝐬𝐭."
      />
    </section>
  )
}