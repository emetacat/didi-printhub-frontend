import { onMounted, onUnmounted } from 'vue'

export function useParticles(isActive) {
  let animationFrameId
  let particles = []
  let canvas = null
  let ctx = null

  class Particle {
    constructor(x, y, type = 'trail') {
      this.x = x
      this.y = y
      this.size = type === 'burst' ? Math.random() * 4 + 2 : Math.random() * 3
      this.speedX =
        type === 'burst' ? Math.random() * 6 - 3 : Math.random() * 2 - 1
      this.speedY =
        type === 'burst' ? Math.random() * 6 - 3 : Math.random() * 2 - 1
      this.color = `hsl(${Math.random() * 60 + 180}, 100%, 70%)`
      if (Math.random() > 0.5)
        this.color = `hsl(${Math.random() * 60 + 300}, 100%, 70%)`
      this.life = 100
    }
    update() {
      this.x += this.speedX
      this.y += this.speedY
      this.life -= 2
      this.size *= 0.95
    }
    draw() {
      if (!ctx) return
      ctx.fillStyle = this.color
      ctx.globalAlpha = Math.max(0, this.life / 100)
      ctx.beginPath()
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  const animate = () => {
    if (!isActive.value || !canvas || !ctx) {
      if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height)
      animationFrameId = requestAnimationFrame(animate)
      return
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    for (let i = 0; i < particles.length; i++) {
      particles[i].update()
      particles[i].draw()
      if (particles[i].life <= 0 || particles[i].size < 0.1) {
        particles.splice(i, 1)
        i--
      }
    }
    animationFrameId = requestAnimationFrame(animate)
  }

  const onMove = (e) => {
    if (isActive.value)
      for (let i = 0; i < 2; i++)
        particles.push(new Particle(e.clientX, e.clientY, 'trail'))
  }
  const onClick = (e) => {
    if (isActive.value)
      for (let i = 0; i < 15; i++)
        particles.push(new Particle(e.clientX, e.clientY, 'burst'))
  }
  const resize = () => {
    if (canvas) {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
  }

  onMounted(() => {
    canvas = document.getElementById('effect-canvas')
    if (canvas) {
      ctx = canvas.getContext('2d')
      resize()
      window.addEventListener('resize', resize)
      window.addEventListener('mousemove', onMove)
      window.addEventListener('click', onClick)
      animate()
    }
  })

  onUnmounted(() => {
    window.removeEventListener('resize', resize)
    window.removeEventListener('mousemove', onMove)
    window.removeEventListener('click', onClick)
    cancelAnimationFrame(animationFrameId)
  })
}
