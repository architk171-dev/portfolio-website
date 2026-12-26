// Sculpt a shallow textured surface from the portrait's anatomical landmarks.
const photo = document.querySelector('img.portrait');
const canvas = document.querySelector('canvas');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const gl = canvas.getContext('webgl', {alpha:true, premultipliedAlpha:false, antialias:true});
if (gl) initialize();

async function initialize() {
  await photo.decode();
  const program = gl.createProgram();
  const shaders = [
    [gl.VERTEX_SHADER, `
      attribute vec2 uv;
      varying vec2 tex;
      varying float light;
      uniform vec2 turn;
      void main(){
        tex = uv;
        // Rotate the whole face around the collar. Ease out only into the suit.
        float aboveCollar = 1. - smoothstep(.60,.79,uv.y);
        float angle = turn.x * .12 * aboveCollar;
        vec2 pivot = vec2(.50,.61);
        vec2 offset = uv - pivot;
        vec2 position = pivot + mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*offset;
        position += vec2(0.,turn.y*.025)*aboveCollar;
        light = turn.x*(uv.x-.48)*aboveCollar*.20;
        gl_Position = vec4(position*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
      }`],
    [gl.FRAGMENT_SHADER, `precision mediump float;
      varying vec2 tex; varying float light; uniform sampler2D portrait;
      uniform vec2 gaze;
      float eyeMask(vec2 center,vec2 radius){
        return 1.-smoothstep(.42,1.,length((tex-center)/radius));
      }
      void main(){
        float eyes = eyeMask(vec2(.393,.295),vec2(.038,.019))
                   + eyeMask(vec2(.517,.275),vec2(.042,.021));
        vec2 sampleAt = tex - gaze * vec2(.004,.0025) * eyes;
        vec4 pixel = texture2D(portrait,sampleAt);
        gl_FragColor=vec4(pixel.rgb*(1.+light),pixel.a);
      }`]
  ];
  for(const [type,source] of shaders){
    const shader=gl.createShader(type);
    gl.shaderSource(shader,source); gl.compileShader(shader);
    gl.attachShader(program,shader);
  }
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) return;
  gl.useProgram(program);
  const vertices=[];
  const cells=64;
  for(let y=0;y<cells;y++) for(let x=0;x<cells;x++){
    for(const [dx,dy] of [[0,0],[1,0],[0,1],[0,1],[1,0],[1,1]]) vertices.push((x+dx)/cells,(y+dy)/cells);
  }
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
  const uv=gl.getAttribLocation(program,'uv');
  gl.enableVertexAttribArray(uv); gl.vertexAttribPointer(uv,2,gl.FLOAT,false,0,0);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  for(const side of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,side,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,photo);
  const uniform=gl.getUniformLocation(program,'turn');
  const gaze=gl.getUniformLocation(program,'gaze');
  let eyeX=0,eyeY=0;
  let x=0,y=0,targetX=0,targetY=0,frame=0;
  function draw(){
    frame=0;
    x+=(targetX-x)*.16; y+=(targetY-y)*.16;
    gl.clear(gl.COLOR_BUFFER_BIT);
    eyeX+=(targetX/.33-eyeX)*.38;
    eyeY+=(targetY/.175-eyeY)*.38;
    gl.uniform2f(gaze,eyeX,eyeY);
    gl.uniform2f(uniform,x,y);
    gl.drawArrays(gl.TRIANGLES,0,vertices.length/2);
    if(Math.abs(targetX-x)+Math.abs(targetY-y)>.001) schedule();
  }
  function schedule(){if(!frame) frame=requestAnimationFrame(draw);}
  function aim(horizontal,vertical){
    targetX=reduced.matches?0:horizontal;
    targetY=reduced.matches?0:vertical;
    schedule();
  }
  canvas.hidden=false;
  photo.style.opacity='0';
  new ResizeObserver(()=>{
    const size=Math.max(1,Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2)));
    canvas.width=canvas.height=size;
    gl.viewport(0,0,size,size);schedule();
  }).observe(canvas);
  function lookAt(clientX,clientY){
    const rect=canvas.getBoundingClientRect();
    const clamp=value=>Math.max(-1,Math.min(1,value));
    aim(.33*clamp((clientX-rect.left-rect.width*.46)/(rect.width*.52)),
        .175*clamp((clientY-rect.top-rect.height*.285)/(rect.height*.52)));
  }
  window.onpointermove=e=>{if(e.pointerType==='mouse')lookAt(e.clientX,e.clientY)};
  window.addEventListener('message',event=>{
    if(event.origin!==location.origin || event.source!==parent) return;
    if(event.data?.type==='cadet-rest') aim(0,0);
    if(event.data?.type==='cadet-look') lookAt(event.data.x,event.data.y);
  });
  document.documentElement.onpointerleave=()=>aim(0,0);
  reduced.onchange=()=>aim(0,0);
  canvas.addEventListener('webglcontextlost',()=>{photo.style.opacity='1';canvas.style.display='none';});
}
