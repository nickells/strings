/* If you're feeling fancy you can add interactivity 
    to your site with Javascript */

// prints "hi" in the browser's dev tools console
console.log('hi');

const $string = document.getElementsByClassName('string')[0]

const $scene = document.getElementById('scene')

console.log($scene)

const tension = (x, flexibility = 1.5) => {
  const sign = Math.sign(x)
  const mag = Math.abs(x)
  return Math.sqrt(mag) * sign * flexibility
}

const mapToSin = ( x, total) => {
  const complete = Math.PI / 2
  return Math.sin((x / total) * complete)
}

class String {
   constructor(pos = [250, 0]){
     this.vel = [0, 0]
     this.acc = [0, 0]
     this.pos = pos
     this.length = 500
     this.contact = [0, 250] // relative to string
     this.gripping = false
     this.rest = [...this.contact] // initially
     
     this.cycles = 1
     
     this.top = document.createElementNS("http://www.w3.org/2000/svg", 'line')
     this.bottom = document.createElementNS("http://www.w3.org/2000/svg", 'line')
     this.top.style = "stroke:rgb(0,0,0);stroke-width:2"
     this.bottom.style = "stroke:rgb(0,0,0);stroke-width:2"

     this.render()
     
     
     $scene.appendChild(this.top)
     $scene.appendChild(this.bottom)
  }
  
  render(){
     this.top.setAttribute('x1', this.pos[0])
     this.top.setAttribute('y1', this.pos[1])

     this.top.setAttribute('x2', this.pos[0] + this.contact[0])
     this.top.setAttribute('y2', this.pos[1] + this.contact[1])

     this.bottom.setAttribute('x1', this.pos[0] + this.contact[0])
     this.bottom.setAttribute('y1', this.pos[1] + this.contact[1])

     this.bottom.setAttribute('x2', this.pos[0])
     this.bottom.setAttribute('y2', this.length)
  }
  
  grip(x,y) {
    this.acc = [0, 0]
    this.vel = [0, 0]
    if (!this.gripping) this.gripping = true
    const diffX = x - this.pos[0]
    const diffY = y - this.pos[1]
    this.contact = [tension(diffX), diffY]
  }
  
  release() {
    this.gripping = false
    
    // let rest = [
    // if (this.contact[0] > 
  }
  
  update(){
    if (!this.gripping) {
      
      let dx = this.rest[0] - this.contact[0]
      let dy = this.rest[1] - this.contact[1]
      
      
      const dirX = Math.sign(dx)
      const dirY = Math.sign(dy)
    
      
      let K = 0.08
            
      let accX = (0.5 * K * Math.pow(dx, 2) ) * dirX
      let accY = 0
      
      const fr = 0.97
      
      this.acc = [accX, accY]

      // We made it over the center so lets reduce the acceleration
      if (Math.sign(this.vel[0]) !== Math.sign(this.vel[0] + this.acc[0])) {
        this.cycles += 1
      }
      this.vel[0] += this.acc[0]
      this.vel[1] += this.acc[1]
      
      this.vel[0] *= fr
      this.vel[1] *= fr
      
      this.contact[0] += this.vel[0]
      this.contact[1] += this.vel[1]
    }
    else {
      this.cycles = 1
    }
    this.render() 
  }
  
}

const STRINGS_COUNT = 16
const w = 500
const int = w / STRINGS_COUNT
const strings = []
for (let i = 1; i <= STRINGS_COUNT; i++) {
  strings.push(new String([int * i, 0]))
}
const str = new String([10,0])
let isGripping = false

document.addEventListener('mousedown', e=> {
  isGripping = true
})
document.addEventListener('mouseup', e=> {
  isGripping = false
  strings.forEach(str => str.release())
  str.release()
})
document.addEventListener('mousemove', e => {
  if (isGripping) {
    strings.forEach(str => {
      if (e.movementX > 0) {
        if (e.clientX >= str.pos[0]) {
          str.grip(e.clientX, e.clientY)
        }
      } else {
        if (e.clientX <= str.pos[0]) {
          str.grip(e.clientX, e.clientY)
        }
      }
        
        
    })
  }
})

function loop() {
  strings.forEach(str => str.update())

  requestAnimationFrame(loop)
}

loop()