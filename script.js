/* If you're feeling fancy you can add interactivity 
    to your site with Javascript */

// prints "hi" in the browser's dev tools console
console.log('hi');

const $string = document.getElementsByClassName('string')[0]

const $scene = document.getElementById('scene')

console.log($scene)

class String {
   constructor(){
     this.vel = [0, 0]
     this.acc = [0, 0]
     this.pos = [200, 0]
     this.length = 500
     this.contact = [0, 200] // relative to string
     
     this.top = document.createElementNS("http://www.w3.org/2000/svg", 'line')
     this.bottom = document.createElementNS("http://www.w3.org/2000/svg", 'line')
     this.top.style = "stroke:rgb(0,0,255);stroke-width:2"
     this.bottom.style = "stroke:rgb(255,0,0);stroke-width:2"

     this.renderPull()
     
     
     $scene.appendChild(this.top)
     $scene.appendChild(this.bottom)
  }
  
  renderPull(){
     this.top.setAttribute('x1', this.pos[0])
     this.top.setAttribute('y1', this.pos[1])

     this.top.setAttribute('x2', this.pos[0] + this.contact[0])
     this.top.setAttribute('y2', this.pos[1] + this.contact[1])

     this.bottom.setAttribute('x1', this.pos[0] + this.contact[0])
     this.bottom.setAttribute('y1', this.pos[1] + this.contact[1])

     this.bottom.setAttribute('x2', this.pos[0])
     this.bottom.setAttribute('y2', this.length)
  }
  
  onmouse(x,y) {
    this.contact = [x - this.pos[0], y - this.pos[1]]
    this.renderPull()
  }
  
}


const str = new String()

document.addEventListener('mousemove', e => {
  str.onmouse(e.clientX, e.clientY)  
})
