'use client';

export default function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
      padding: '20px'
    }}>
      <div style={{
        width: '800px',
        height: '1800px',
        position: 'relative',
        background: 'linear-gradient(135deg, #2c5f8d 0%, #4a7ba7 20%, #3d6a8f 40%, #1f4068 60%, #2c5f8d 80%, #3d6a8f 100%)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
        overflow: 'hidden',
        borderRadius: '20px'
      }}>
        {/* Metallic X texture overlay */}
        <div style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: `
            linear-gradient(45deg, transparent 45%, rgba(192,192,192,0.1) 48%, rgba(169,169,169,0.15) 50%, rgba(192,192,192,0.1) 52%, transparent 55%),
            linear-gradient(-45deg, transparent 45%, rgba(192,192,192,0.1) 48%, rgba(169,169,169,0.15) 50%, rgba(192,192,192,0.1) 52%, transparent 55%)
          `,
          backgroundSize: '100px 100px',
          opacity: 0.3
        }}></div>

        {/* Shine effects */}
        <div style={{
          position: 'absolute',
          top: '-50%',
          left: '-50%',
          width: '200%',
          height: '200%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)',
          animation: 'shine 8s ease-in-out infinite',
          pointerEvents: 'none'
        }}></div>

        {/* Content container */}
        <div style={{
          position: 'relative',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '80px 60px',
          textAlign: 'center'
        }}>

          {/* Mountain Peak SVG */}
          <div style={{
            marginBottom: '40px'
          }}>
            <svg width="200" height="150" viewBox="0 0 200 150" style={{ filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.3))' }}>
              <defs>
                <linearGradient id="mountainGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#ffffff', stopOpacity: 1 }} />
                  <stop offset="40%" style={{ stopColor: '#e8f4f8', stopOpacity: 1 }} />
                  <stop offset="70%" style={{ stopColor: '#b8d4e0', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#8aabc0', stopOpacity: 1 }} />
                </linearGradient>
              </defs>
              <polygon points="100,20 40,130 160,130" fill="url(#mountainGrad)" />
              <polygon points="100,20 100,80 120,130 160,130" fill="rgba(255,255,255,0.3)" />
            </svg>
          </div>

          {/* 3D Metallic SG Logo */}
          <div style={{
            position: 'relative',
            marginBottom: '60px',
            perspective: '1000px'
          }}>
            <div style={{
              fontSize: '180px',
              fontWeight: '900',
              fontFamily: 'Arial Black, sans-serif',
              background: 'linear-gradient(135deg, #e8e8e8 0%, #ffffff 20%, #c0c0c0 40%, #a9a9a9 50%, #808080 60%, #a9a9a9 70%, #c0c0c0 80%, #ffffff 90%, #e8e8e8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '0 10px 30px rgba(0,0,0,0.5)',
              letterSpacing: '-10px',
              transform: 'rotateX(10deg)',
              filter: 'drop-shadow(0 15px 25px rgba(0,0,0,0.4)) drop-shadow(0 5px 10px rgba(255,255,255,0.3))',
              position: 'relative'
            }}>
              SG
              <div style={{
                position: 'absolute',
                top: '5px',
                left: '5px',
                fontSize: '180px',
                fontWeight: '900',
                letterSpacing: '-10px',
                background: 'linear-gradient(135deg, rgba(0,0,0,0.3) 0%, transparent 50%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                zIndex: -1
              }}>
                SG
              </div>
            </div>
          </div>

          {/* Main tagline */}
          <div style={{
            marginBottom: '50px'
          }}>
            <h1 style={{
              fontSize: '42px',
              fontWeight: '700',
              color: '#ffffff',
              margin: '0 0 15px 0',
              fontFamily: 'Arial, sans-serif',
              textShadow: '0 4px 12px rgba(0,0,0,0.5), 0 2px 4px rgba(0,0,0,0.3)',
              lineHeight: '1.3',
              letterSpacing: '1px'
            }}>
              Spin Ghar Media
            </h1>
            <p style={{
              fontSize: '32px',
              fontWeight: '400',
              color: '#ffffff',
              margin: '0',
              fontFamily: 'Arial, sans-serif',
              textShadow: '0 3px 10px rgba(0,0,0,0.4)',
              lineHeight: '1.4',
              letterSpacing: '0.5px'
            }}>
              Fast facts, deep insight —<br />
              Afghanistan & the region.
            </p>
          </div>

          {/* Divider line */}
          <div style={{
            width: '80%',
            height: '2px',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)',
            marginBottom: '40px',
            boxShadow: '0 2px 8px rgba(255,255,255,0.3)'
          }}></div>

          {/* Hashtags */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
            fontSize: '28px',
            color: '#ffffff',
            fontFamily: 'Arial, sans-serif',
            fontWeight: '600',
            textShadow: '0 2px 8px rgba(0,0,0,0.4)',
            letterSpacing: '0.5px'
          }}>
            <div>#SpinGharMedia #Afghanistan</div>
            <div>#RegionalIntel #RealNews</div>
            <div>#FrontlineInsight #VerifiedReports</div>
            <div>#NewsThatMatters</div>
          </div>
        </div>

        <style jsx>{`
          @keyframes shine {
            0%, 100% {
              transform: translate(-25%, -25%);
            }
            50% {
              transform: translate(-75%, -75%);
            }
          }
        `}</style>
      </div>
    </div>
  );
}
