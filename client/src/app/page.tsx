import styles from './page.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <h1 className="fade-in">बोलचाल (Bolchaal)</h1>
        <p className={`${styles.subtitle} fade-in`} style={{ animationDelay: '0.2s' }}>
          Connect with your world, uniquely.
        </p>
        <div className={`${styles.status} glass fade-in`} style={{ animationDelay: '0.4s' }}>
          <span>System status:</span>
          <span className={styles.online}>Online & Ready</span>
        </div>
      </div>
      
      <div className={styles.features}>
        {[
          { title: 'Real-time', desc: 'Instant messaging with Socket.io' },
          { title: 'Secure', desc: 'End-to-end focus with JWT auth' },
          { title: 'Modern', desc: 'Built with Next.js 14 and Express' }
        ].map((feature, idx) => (
          <div 
            key={feature.title} 
            className={`${styles.card} glass fade-in`} 
            style={{ animationDelay: `${0.6 + idx * 0.1}s` }}
          >
            <h3>{feature.title}</h3>
            <p>{feature.desc}</p>
          </div>
        ))}
      </div>
    </main>
  )
}
