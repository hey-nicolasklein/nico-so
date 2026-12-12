import * as T from "three";

// Displace a dense grid in local desk units. Keep the edges and typography
// pinned against the mat, so tilting never exposes a gap behind the print.
export function reliefMaterial(print: T.Texture) {
    return new T.ShaderMaterial({
        uniforms: {
            print: { value: print },
            depthField: { value: null as T.Texture | null },
            lift: { value: 0 },
            clay: { value: 0 },
            tilt: { value: new T.Vector2() },
            day: { value: 91 },
        },
        vertexShader: `
            uniform sampler2D depthField;
            uniform float lift;
            varying vec3 viewPoint;
            varying vec2 st;
            varying float relief;
            void main(){
                st=uv;
                vec2 rim=min(uv,1.0-uv);
                float pin=smoothstep(0.0,0.115,min(rim.x,rim.y));
                relief=texture2D(depthField,uv).r*pin;
                vec3 p=position;
                p.z+=lift*relief*33.;
                viewPoint=(modelViewMatrix*vec4(p,1.)).xyz;
                gl_Position=projectionMatrix*vec4(viewPoint,1.);
            }`,
        fragmentShader: `
            uniform sampler2D print;
            uniform float lift;
            uniform vec2 tilt;
            uniform float day;
            uniform float clay;
            varying vec3 viewPoint;
            varying vec2 st;
            varying float relief;
            void main(){
                vec2 uv=st;
                float phase=tilt.x*7.+tilt.y*4.;
                // Day 93's reflection moves independently below the horizon.
                if(day==93. && uv.y<.486){
                    float water=smoothstep(0.,.26,.486-uv.y);
                    uv.x+=water*lift*.013*(sin(195.*uv.y+phase)-sin(195.*uv.y));
                }
                vec3 color=texture2D(print,uv).rgb;
                float strip=st.x+.32*st.y-.64-tilt.x*.52+tilt.y*.15;
                float shine=exp(-strip*strip*95.)*lift;
                // A cool foil glint on glass and chrome, softer on paper.
                float foil=(day==69. || day==83. || day==22.) ? .32 : .09;
                color+=shine*foil*relief*vec3(.76,.87,1.);
                if(day==100.)color.g+=lift*.38*color.g*color.g*(.5+.5*sin(phase));
                // Relight the actual displaced triangles like an unpainted plaster cast.
                vec3 normal=normalize(cross(dFdx(viewPoint),dFdy(viewPoint)));
                float light=max(0.,dot(normal,normalize(vec3(-.72,.59,.56))));
                vec3 plaster=vec3(.95,.83,.68)*(.14+.82*light)*(.72+.28*relief);
                gl_FragColor=vec4(mix(color,plaster,clay),1.);
                #include <colorspace_fragment>
            }`,
    });
}
