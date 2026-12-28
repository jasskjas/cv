const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PostFX-DwoMlze4.js","assets/index-CV6rc-m5.js","assets/index-DDznmOa8.css","assets/Gltf-aMqW0ws9.js","assets/Play-BMnTTAxy.js"])))=>i.map(i=>d[i]);
import{r as l,j as e,d as je,U as wt,P as bt,_ as Mt}from"./index-CV6rc-m5.js";import{B as _e,V as E,a5 as Et,F as Te,a6 as Se,a7 as Q,a8 as _t,a9 as at,K as ct,aa as Oe,ab as De,b as Ae,_ as lt,a1 as ee,M as dt,ac as At,I as Lt,f as k,u as Le,C as Z,a as T,A as ut,ad as ft,c as Ce,d as Pe,j as pt,i as Ct,ae as Pt,af as Ge,ag as kt,ah as zt,ai as Ne,Q as Rt,h as Bt,e as Ut,aj as It,ak as Tt,S as Ot,l as Dt,g as Gt}from"./Gltf-aMqW0ws9.js";import{_ as Fe,C as m,B as _,I as ht,r as A,a as mt,g as X,o as G,H as ke,A as Nt,n as Ft,x as Ht,R as Wt,c as xt,P as Vt,S as He,b as qt,d as $t,t as Kt,u as Qt}from"./Play-BMnTTAxy.js";const We=new _e,ne=new E;class ze extends Et{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const n=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],s=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],r=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(r),this.setAttribute("position",new Te(n,3)),this.setAttribute("uv",new Te(s,2))}applyMatrix4(n){const s=this.attributes.instanceStart,r=this.attributes.instanceEnd;return s!==void 0&&(s.applyMatrix4(n),r.applyMatrix4(n),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(n){let s;n instanceof Float32Array?s=n:Array.isArray(n)&&(s=new Float32Array(n));const r=new Se(s,6,1);return this.setAttribute("instanceStart",new Q(r,3,0)),this.setAttribute("instanceEnd",new Q(r,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(n,s=3){let r;n instanceof Float32Array?r=n:Array.isArray(n)&&(r=new Float32Array(n));const o=new Se(r,s*2,1);return this.setAttribute("instanceColorStart",new Q(o,s,0)),this.setAttribute("instanceColorEnd",new Q(o,s,s)),this}fromWireframeGeometry(n){return this.setPositions(n.attributes.position.array),this}fromEdgesGeometry(n){return this.setPositions(n.attributes.position.array),this}fromMesh(n){return this.fromWireframeGeometry(new _t(n.geometry)),this}fromLineSegments(n){const s=n.geometry;return this.setPositions(s.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _e);const n=this.attributes.instanceStart,s=this.attributes.instanceEnd;n!==void 0&&s!==void 0&&(this.boundingBox.setFromBufferAttribute(n),We.setFromBufferAttribute(s),this.boundingBox.union(We))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new at),this.boundingBox===null&&this.computeBoundingBox();const n=this.attributes.instanceStart,s=this.attributes.instanceEnd;if(n!==void 0&&s!==void 0){const r=this.boundingSphere.center;this.boundingBox.getCenter(r);let o=0;for(let i=0,a=n.count;i<a;i++)ne.fromBufferAttribute(n,i),o=Math.max(o,r.distanceToSquared(ne)),ne.fromBufferAttribute(s,i),o=Math.max(o,r.distanceToSquared(ne));this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(n){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(n)}}class gt extends ze{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(n){const s=n.length-3,r=new Float32Array(2*s);for(let o=0;o<s;o+=3)r[2*o]=n[o],r[2*o+1]=n[o+1],r[2*o+2]=n[o+2],r[2*o+3]=n[o+3],r[2*o+4]=n[o+4],r[2*o+5]=n[o+5];return super.setPositions(r),this}setColors(n,s=3){const r=n.length-s,o=new Float32Array(2*r);if(s===3)for(let i=0;i<r;i+=s)o[2*i]=n[i],o[2*i+1]=n[i+1],o[2*i+2]=n[i+2],o[2*i+3]=n[i+3],o[2*i+4]=n[i+4],o[2*i+5]=n[i+5];else for(let i=0;i<r;i+=s)o[2*i]=n[i],o[2*i+1]=n[i+1],o[2*i+2]=n[i+2],o[2*i+3]=n[i+3],o[2*i+4]=n[i+4],o[2*i+5]=n[i+5],o[2*i+6]=n[i+6],o[2*i+7]=n[i+7];return super.setColors(o,s),this}fromLine(n){const s=n.geometry;return this.setPositions(s.attributes.position.array),this}}class Re extends ct{constructor(n){super({type:"LineMaterial",uniforms:Oe.clone(Oe.merge([De.common,De.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ae(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${parseInt(lt.replace(/\D+/g,""))>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(s){this.uniforms.diffuse.value=s}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(s){s===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(s){this.uniforms.linewidth.value=s}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(s){!!s!="USE_DASH"in this.defines&&(this.needsUpdate=!0),s===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(s){this.uniforms.dashScale.value=s}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(s){this.uniforms.dashSize.value=s}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(s){this.uniforms.dashOffset.value=s}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(s){this.uniforms.gapSize.value=s}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(s){this.uniforms.opacity.value=s}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(s){this.uniforms.resolution.value.copy(s)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(s){!!s!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),s===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(n)}}const Ve=new E,qe=new E,L=new ee,C=new ee,B=new ee,fe=new E,pe=new dt,P=new At,$e=new E,se=new _e,oe=new at,U=new ee;let I,we,vt,W;function Ke(t,n,s){return U.set(0,0,-n,1).applyMatrix4(t.projectionMatrix),U.multiplyScalar(1/U.w),U.x=W/s.width,U.y=W/s.height,U.applyMatrix4(t.projectionMatrixInverse),U.multiplyScalar(1/U.w),Math.abs(Math.max(U.x,U.y))}function Xt(t,n){for(let s=0,r=we.count;s<r;s++){P.start.fromBufferAttribute(we,s),P.end.fromBufferAttribute(vt,s);const o=new E,i=new E;I.distanceSqToSegment(P.start,P.end,i,o),i.distanceTo(o)<W*.5&&n.push({point:i,pointOnLine:o,distance:I.origin.distanceTo(i),object:t,face:null,faceIndex:s,uv:null,uv2:null})}}function Zt(t,n,s){const r=n.projectionMatrix,i=t.material.resolution,a=t.matrixWorld,d=t.geometry,c=d.attributes.instanceStart,p=d.attributes.instanceEnd,f=-n.near;I.at(1,B),B.w=1,B.applyMatrix4(n.matrixWorldInverse),B.applyMatrix4(r),B.multiplyScalar(1/B.w),B.x*=i.x/2,B.y*=i.y/2,B.z=0,fe.copy(B),pe.multiplyMatrices(n.matrixWorldInverse,a);for(let u=0,j=c.count;u<j;u++){if(L.fromBufferAttribute(c,u),C.fromBufferAttribute(p,u),L.w=1,C.w=1,L.applyMatrix4(pe),C.applyMatrix4(pe),L.z>f&&C.z>f)continue;if(L.z>f){const w=L.z-C.z,g=(L.z-f)/w;L.lerp(C,g)}else if(C.z>f){const w=C.z-L.z,g=(C.z-f)/w;C.lerp(L,g)}L.applyMatrix4(r),C.applyMatrix4(r),L.multiplyScalar(1/L.w),C.multiplyScalar(1/C.w),L.x*=i.x/2,L.y*=i.y/2,C.x*=i.x/2,C.y*=i.y/2,P.start.copy(L),P.start.z=0,P.end.copy(C),P.end.z=0;const h=P.closestPointToPointParameter(fe,!0);P.at(h,$e);const M=k.lerp(L.z,C.z,h),x=M>=-1&&M<=1,y=fe.distanceTo($e)<W*.5;if(x&&y){P.start.fromBufferAttribute(c,u),P.end.fromBufferAttribute(p,u),P.start.applyMatrix4(a),P.end.applyMatrix4(a);const w=new E,g=new E;I.distanceSqToSegment(P.start,P.end,g,w),s.push({point:g,pointOnLine:w,distance:I.origin.distanceTo(g),object:t,face:null,faceIndex:u,uv:null,uv2:null})}}}class yt extends Lt{constructor(n=new ze,s=new Re({color:Math.random()*16777215})){super(n,s),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const n=this.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=new Float32Array(2*s.count);for(let a=0,d=0,c=s.count;a<c;a++,d+=2)Ve.fromBufferAttribute(s,a),qe.fromBufferAttribute(r,a),o[d]=d===0?0:o[d-1],o[d+1]=o[d]+Ve.distanceTo(qe);const i=new Se(o,2,1);return n.setAttribute("instanceDistanceStart",new Q(i,1,0)),n.setAttribute("instanceDistanceEnd",new Q(i,1,1)),this}raycast(n,s){const r=this.material.worldUnits,o=n.camera;o===null&&!r&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const i=n.params.Line2!==void 0&&n.params.Line2.threshold||0;I=n.ray;const a=this.matrixWorld,d=this.geometry,c=this.material;W=c.linewidth+i,we=d.attributes.instanceStart,vt=d.attributes.instanceEnd,d.boundingSphere===null&&d.computeBoundingSphere(),oe.copy(d.boundingSphere).applyMatrix4(a);let p;if(r)p=W*.5;else{const u=Math.max(o.near,oe.distanceToPoint(I.origin));p=Ke(o,u,c.resolution)}if(oe.radius+=p,I.intersectsSphere(oe)===!1)return;d.boundingBox===null&&d.computeBoundingBox(),se.copy(d.boundingBox).applyMatrix4(a);let f;if(r)f=W*.5;else{const u=Math.max(o.near,se.distanceToPoint(I.origin));f=Ke(o,u,c.resolution)}se.expandByScalar(f),I.intersectsBox(se)!==!1&&(r?Xt(this,s):Zt(this,o,s))}}class Jt extends yt{constructor(n=new gt,s=new Re({color:Math.random()*16777215})){super(n,s),this.isLine2=!0,this.type="Line2"}}const Qe=l.forwardRef(function({points:n,color:s=16777215,vertexColors:r,linewidth:o,lineWidth:i,segments:a,dashed:d,...c},p){var f,u;const j=Le(y=>y.size),v=l.useMemo(()=>a?new yt:new Jt,[a]),[h]=l.useState(()=>new Re),M=(r==null||(f=r[0])==null?void 0:f.length)===4?4:3,x=l.useMemo(()=>{const y=a?new ze:new gt,w=n.map(g=>{const S=Array.isArray(g);return g instanceof E||g instanceof ee?[g.x,g.y,g.z]:g instanceof Ae?[g.x,g.y,0]:S&&g.length===3?[g[0],g[1],g[2]]:S&&g.length===2?[g[0],g[1],0]:g});if(y.setPositions(w.flat()),r){s=16777215;const g=r.map(S=>S instanceof Z?S.toArray():S);y.setColors(g.flat(),M)}return y},[n,a,r,M]);return l.useLayoutEffect(()=>{v.computeLineDistances()},[n,v]),l.useLayoutEffect(()=>{d?h.defines.USE_DASH="":delete h.defines.USE_DASH,h.needsUpdate=!0},[d,h]),l.useEffect(()=>()=>{x.dispose(),h.dispose()},[x]),l.createElement("primitive",Fe({object:v,ref:p},c),l.createElement("primitive",{object:x,attach:"geometry"}),l.createElement("primitive",Fe({object:h,attach:"material",color:s,vertexColors:!!r,resolution:[j.width,j.height],linewidth:(u=o??i)!==null&&u!==void 0?u:1,dashed:d,transparent:M===4},c)))}),Yt=()=>parseInt(lt.replace(/\D+/g,"")),en=Yt();class tn extends ct{constructor(){super({uniforms:{time:{value:0},fade:{value:1}},vertexShader:`
      uniform float time;
      attribute float size;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 0.5);
        gl_PointSize = size * (30.0 / -mvPosition.z) * (3.0 + sin(time + 100.0));
        gl_Position = projectionMatrix * mvPosition;
      }`,fragmentShader:`
      uniform sampler2D pointTexture;
      uniform float fade;
      varying vec3 vColor;
      void main() {
        float opacity = 1.0;
        if (fade == 1.0) {
          float d = distance(gl_PointCoord, vec2(0.5, 0.5));
          opacity = 1.0 / (1.0 + exp(16.0 * (d - 0.25)));
        }
        gl_FragColor = vec4(vColor, opacity);

        #include <tonemapping_fragment>
	      #include <${en>=154?"colorspace_fragment":"encodings_fragment"}>
      }`})}}const nn=t=>new E().setFromSpherical(new ft(t,Math.acos(1-Math.random()*2),Math.random()*2*Math.PI)),sn=l.forwardRef(({radius:t=100,depth:n=50,count:s=5e3,saturation:r=0,factor:o=4,fade:i=!1,speed:a=1},d)=>{const c=l.useRef(),[p,f,u]=l.useMemo(()=>{const v=[],h=[],M=Array.from({length:s},()=>(.5+.5*Math.random())*o),x=new Z;let y=t+n;const w=n/s;for(let g=0;g<s;g++)y-=w*Math.random(),v.push(...nn(y).toArray()),x.setHSL(g/s,r,.9),h.push(x.r,x.g,x.b);return[new Float32Array(v),new Float32Array(h),new Float32Array(M)]},[s,n,o,t,r]);T(v=>c.current&&(c.current.uniforms.time.value=v.clock.getElapsedTime()*a));const[j]=l.useState(()=>new tn);return l.createElement("points",{ref:d},l.createElement("bufferGeometry",null,l.createElement("bufferAttribute",{attach:"attributes-position",args:[p,3]}),l.createElement("bufferAttribute",{attach:"attributes-color",args:[f,3]}),l.createElement("bufferAttribute",{attach:"attributes-size",args:[u,1]})),l.createElement("primitive",{ref:c,object:j,attach:"material",blending:ut,"uniforms-fade-value":i,depthWrite:!1,transparent:!0,vertexColors:!0}))}),F=[["sf","#5aa9e6"],["opanga",m.aqua]],be=(t,n)=>[t*(n?3.4:6.4),0,1.6];function jt({items:t,color:n="#ffd3cf",glow:s="#8a4a86"}){return e.jsxs(ht,{items:t,children:[e.jsx("icosahedronGeometry",{args:[1,1]}),e.jsx("meshStandardMaterial",{color:n,emissive:s,emissiveIntensity:.35,flatShading:!0})]})}const Me=(t,n,s,r,o,i=5)=>Array.from({length:i},(a,d)=>{const c=d-(i-1)/2,p=r*(1-Math.abs(c)*.22)*(.85+A(o+d)*.3);return{position:[t+c*r*.8,n+A(o+d+1)*r*.3,s],scale:[p,p*.7,p*.8]}});function on(t){const n=document.createElement("canvas");n.width=256,n.height=160;const s=n.getContext("2d");s.fillStyle="#f4f9ff",s.fillRect(0,0,256,160),s.fillStyle="#2f6fd0",s.fillRect(0,0,256,22),t==="bars"&&[40,66,52,90,112].forEach((o,i)=>{s.fillStyle=i%2?"#5aa9e6":"#2f6fd0",s.fillRect(22+i*45,148-o,30,o)}),t==="line"&&(s.strokeStyle="#e8734f",s.lineWidth=8,s.beginPath(),[[14,130],[62,100],[108,112],[156,70],[198,80],[242,40]].forEach(([o,i],a)=>a?s.lineTo(o,i):s.moveTo(o,i)),s.stroke()),t==="donut"&&(s.lineWidth=26,[["#2f6fd0",0,3.4],["#5aa9e6",3.4,5],["#ffb45e",5,6.28]].forEach(([o,i,a])=>{s.strokeStyle=o,s.beginPath(),s.arc(128,92,44,i,a),s.stroke()}));const r=new Ce(n);return r.colorSpace=Pe,r}function rn(){const t=l.useMemo(()=>["bars","line","donut"].map(on),[]),n=l.useMemo(()=>[...Me(-.7,2.9,-1,.55,3),...Me(1.1,3.8,-.6,.4,20,4)],[]);return e.jsxs(e.Fragment,{children:[e.jsx(jt,{items:n,color:"#f2f8ff",glow:"#5aa9e6"}),[[-1.35,1.15,-.2,.45],[0,1.5,-.9,0],[1.35,1.15,-.2,-.45]].map(([s,r,o,i],a)=>e.jsxs("group",{position:[s,0,o],"rotation-y":i,children:[e.jsx(_,{shape:"cylinder",args:[.05,.08,r,8],color:"#c9bfe8",position:[0,r/2,0]}),e.jsxs("mesh",{position:[0,r+.35,0],children:[e.jsx("boxGeometry",{args:[1.25,.85,.07]}),e.jsx("meshStandardMaterial",{color:"#1c2f5a"})]}),e.jsxs("mesh",{position:[0,r+.35,.04],children:[e.jsx("planeGeometry",{args:[1.14,.74]}),e.jsx("meshBasicMaterial",{map:t[a],toneMapped:!1})]})]},a)),[[-1.6,.9,.9],[1.7,.6,.8]].map(([s,r,o],i)=>e.jsxs("group",{position:[s,0,o],children:[e.jsx(_,{shape:"cylinder",args:[.32,.32,r,12],color:"#e6f0ff",position:[0,r/2,0]}),e.jsx(_,{shape:"sphere",args:[.34,1],color:"#5aa9e6",position:[0,r,0]})]},i))]})}const he=48,Xe=[[-1.3,2.7,-.5],[-.3,3.5,-.9],[.8,2.9,-.4],[1.5,3.7,-1],[.1,2.3,0]],Ze=[0,1,1,2,2,3,0,4,4,2,1,3];function an(){const t=l.useRef(),n=l.useMemo(mt,[]),s=l.useMemo(()=>new Float32Array(Ze.flatMap(a=>Xe[a])),[]),r=l.useMemo(()=>[X(m.aqua,2),X(m.gold,1.8),new Z("#14312c")],[]),o=a=>{if(!a||t.current===a)return;t.current=a;const d=new dt;for(let c=0;c<he;c++){const p=Math.floor(c/16),f=Math.floor(c%16/4),u=c%4;a.setMatrixAt(c,d.makeTranslation((p-1)*1.15-.24+u*.16,.35+f*.38,-.08+(p===1?-.4:0))),a.setColorAt(c,r[c%3])}},i=l.useRef(0);return T(({clock:a})=>{const d=Math.floor(a.elapsedTime*3);if(!(n||d===i.current)){i.current=d;for(let c=0;c<he;c++)t.current.setColorAt(c,r[Math.floor(A(c*7+d)*3)]);t.current.instanceColor.needsUpdate=!0}}),e.jsxs(e.Fragment,{children:[[-1,0,1].map(a=>e.jsx(_,{args:[.9,1.7,.7],color:"#22283f",position:[a*1.15,.85,a?-.45:-.85]},a)),e.jsxs("instancedMesh",{ref:o,args:[void 0,void 0,he],frustumCulled:!1,children:[e.jsx("boxGeometry",{args:[.09,.09,.05]}),e.jsx("meshBasicMaterial",{toneMapped:!1})]}),Xe.map((a,d)=>e.jsx(_,{shape:"sphere",args:[.19,0],color:m.aqua,glow:!0,position:a},d)),e.jsxs("lineSegments",{children:[e.jsx("bufferGeometry",{children:e.jsx("bufferAttribute",{attach:"attributes-position",array:s,count:Ze.length,itemSize:3})}),e.jsx("lineBasicMaterial",{color:m.aqua})]}),[[-1.6,.9],[1.6,.8]].map(([a,d],c)=>e.jsx(_,{args:[.55,.3,.55],color:"#2f6b60",position:[a,.15,d]},c))]})}function Je({side:t,portrait:n,id:s,color:r,label:o,seen:i,onPick:a,children:d}){const[c,,p]=be(t,n),f=n?.82:1;return e.jsxs("group",{position:[c,0,p],scale:f,onClick:u=>{u.stopPropagation(),u.delta<8&&!G.moved&&a(s)},children:[e.jsx(_,{shape:"cylinder",args:[2.45,2.25,.35,8],color:t<0?"#b9d6ff":"#3d5a72",position:[0,-.18,0]}),e.jsx(_,{shape:"cylinder",args:[2.2,.6,1.6,8],color:"#4a3670",position:[0,-1.15,0]}),e.jsx(_,{shape:"torus",args:[2.4,.04,6,32],color:r,glow:!0,position:[0,.01,0],"rotation-x":Math.PI/2}),d,i&&e.jsxs(e.Fragment,{children:[e.jsx(_,{shape:"crystal",args:[.28],color:m.gold,glow:!0,position:[0,4.5,0]}),e.jsx(_,{shape:"cylinder",args:[.025,.025,1.6,6],color:m.gold,glow:!0,position:[0,3.5,0]})]}),e.jsx(ke,{center:!0,position:[0,-.75,2.3],zIndexRange:[4,0],children:e.jsxs("button",{className:"tag",onClick:()=>a(s),children:[i?"✔ ":"",o]})})]})}function cn(){return e.jsxs("group",{position:[-1.45,0,-1.9],children:[[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]].map(([t,n],s)=>e.jsx(_,{args:[.09,4.4,.09],color:m.coral,position:[t,2.2,n]},s)),[.8,1.7,2.6,3.5,4.4].map(t=>e.jsx(_,{args:[.74,.07,.74],color:"#c9bfe8",position:[0,t,0]},t)),e.jsx(_,{args:[.85,.09,.3],color:"#c9bfe8",position:[.6,2.6,.45],"rotation-y":-.55}),e.jsx(_,{shape:"sphere",args:[.13,0],color:m.coral,glow:!0,position:[0,4.65,0]})]})}function Ye({to:t}){const n=[0,-1],s=t[0]-n[0],r=t[2]-n[1],o=Math.hypot(s,r);return e.jsxs("group",{position:[(n[0]+t[0])/2,0,(n[1]+t[2])/2],"rotation-y":Math.atan2(s,r),children:[e.jsx(_,{args:[.9,.12,o],color:"#8d74c4",position:[0,-.12,0]}),[-.45,.45].map(i=>e.jsx(_,{args:[.06,.06,o],color:m.gold,glow:!0,position:[i,.22,0]},i))]})}function ln({s:t,portrait:n,seen:s,onPick:r}){const o=l.useMemo(()=>[[-9,-4.5,-5,2.4],[8,-5,-6,2.8],[-3,-5.5,3,2],[5,-4,3,1.6],[0,-5,-8,3.2],[-12,-2,-12,2.6],[13,-2.5,-10,2.4]].flatMap(([c,p,f,u],j)=>Me(c,p,f,u,j*11,5)),[]),[i,a]=[be(-1,n),be(1,n)],d=([c,p])=>({id:c,color:p,label:t.cards[c][0],seen:s.includes(c),onPick:r,portrait:n});return e.jsxs("group",{children:[e.jsx(_,{shape:"cylinder",args:[1.9,1.7,.4,24],color:"#d8cdf2",position:[0,-.2,-1]}),e.jsx(_,{shape:"cylinder",args:[1.65,.3,2.2,10],color:"#4a3670",position:[0,-1.5,-1]}),e.jsx(_,{shape:"torus",args:[1.55,.05,6,32],color:m.gold,glow:!0,position:[0,.02,-1],"rotation-x":Math.PI/2}),e.jsx(cn,{}),e.jsx(Ye,{to:i}),e.jsx(Ye,{to:a}),e.jsx(Je,{side:-1,...d(F[0]),children:e.jsx(rn,{})}),e.jsx(Je,{side:1,...d(F[1]),children:e.jsx(an,{})}),e.jsx(jt,{items:o})]})}const D=140,re=1.4,et=7,ae=[0,0,-1],me=70,ce=t=>t*t*(3-2*t),dn=t=>t?[0,D-4.4,0]:[-5.4,D-3.2,0];function Ee(t,n,s){const r=dn(n),o=ce(t);return s.set(k.lerp(ae[0],r[0],o)+Math.sin(t*Math.PI)*(n?2:6),k.lerp(ae[1],r[1],o),k.lerp(ae[2],r[2],o))}function un(){const t=l.useRef(),n=l.useMemo(()=>new Ct,[]),s=l.useMemo(()=>[X(m.gold,2),X(m.coral,1.8),X(m.pink,1.4)],[]),r=o=>{if(!(!o||t.current===o)){t.current=o;for(let i=0;i<me;i++)o.setColorAt(i,s[i%s.length])}};return T(({clock:o})=>{for(let i=0;i<me;i++){const a=(o.elapsedTime*(1.6+A(i))+A(i+7))%1,d=.15+a*.5;n.position.set((A(i+1)-.5)*d,.2-a*2.4,(A(i+2)-.5)*d),n.scale.setScalar((1-a)*(.14+A(i+3)*.14)),n.updateMatrix(),t.current.setMatrixAt(i,n.matrix)}t.current.instanceMatrix.needsUpdate=!0}),e.jsxs("instancedMesh",{ref:r,args:[void 0,void 0,me],frustumCulled:!1,children:[e.jsx("icosahedronGeometry",{args:[1,0]}),e.jsx("meshBasicMaterial",{toneMapped:!1})]})}function St(){return e.jsxs(e.Fragment,{children:[e.jsxs("mesh",{position:[0,1.3,0],castShadow:!0,children:[e.jsx("cylinderGeometry",{args:[.66,.55,1.8,16]}),e.jsx("meshStandardMaterial",{color:"#fff1e2",roughness:.6})]}),e.jsxs("mesh",{position:[0,1.55,0],children:[e.jsx("cylinderGeometry",{args:[.665,.645,.22,16]}),e.jsx("meshStandardMaterial",{color:m.coral})]}),e.jsxs("mesh",{position:[0,2.22,0],"rotation-x":Math.PI/2,children:[e.jsx("torusGeometry",{args:[.68,.1,10,32]}),e.jsx("meshStandardMaterial",{color:m.gold,roughness:.4,metalness:.3})]}),e.jsxs("mesh",{position:[0,2.75,0],renderOrder:1,children:[e.jsx("sphereGeometry",{args:[.74,24,16]}),e.jsx("meshStandardMaterial",{color:"#bfe9ff",roughness:.1,transparent:!0,opacity:.16,depthWrite:!1})]}),e.jsxs("mesh",{position:[0,3.6,0],children:[e.jsx("coneGeometry",{args:[.12,.3,10]}),e.jsx("meshStandardMaterial",{color:m.coral})]}),[0,1,2].map(t=>e.jsx("group",{"rotation-y":t*Math.PI*2/3+Math.PI/3,children:e.jsxs("mesh",{position:[0,.7,.72],"rotation-x":.5,castShadow:!0,children:[e.jsx("boxGeometry",{args:[.12,1,.5]}),e.jsx("meshStandardMaterial",{color:m.coral})]})},t)),e.jsxs("mesh",{position:[0,.3,0],castShadow:!0,children:[e.jsx("cylinderGeometry",{args:[.4,.5,.25,14]}),e.jsx("meshStandardMaterial",{color:m.violet})]})]})}function fn({stage:t,flight:n,portrait:s,calm:r,onArrive:o}){const i=l.useRef(),a=l.useRef(),d=l.useRef(),c=l.useRef({time:0,done:!1,gone:0});return T(({clock:p},f)=>{const u=c.current;t==="rocket"?u.time+=Math.min(f,.05):u.time=t==="work"?0:re+et,t==="work"&&(u.done=!1);const j=k.clamp((u.time-re)/et,0,1);n.current.k=j;const v=i.current;Ee(j,s,v.position),n.current.position.copy(v.position);const h=t==="rocket"&&u.time>re&&j<1;d.current.visible=h,h&&(v.position.x+=Math.sin(u.time*40)*.03*Math.max(1-j*5,0)),j>=1&&!r&&(v.position.y+=Math.sin(p.elapsedTime)*.08),v.rotation.z=-Math.cos(j*Math.PI)*Math.sin(j*Math.PI)*.35;const M=t==="universe"||t==="dive";u.gone=M?r?1:Math.min(u.gone+f,1):0,v.scale.setScalar(Math.max((1-.3*ce(j))*(1-ce(u.gone)),.001)),v.visible=u.gone<1;const x=t==="work"?0:Math.min(u.time/re,1),y=ce(x);a.current.position.set(1.35*(1-y),2.45*y+Math.sin(x*Math.PI)*1.6,.9*(1-y)),a.current.scale.setScalar(k.lerp(.75,.52,y)),a.current.rotation.y=-.35*(1-y)+(r?0:Math.sin(x*Math.PI*2)*.6),t==="rocket"&&j>=1&&!u.done&&(u.done=!0,o())}),e.jsxs("group",{ref:i,position:ae,children:[e.jsx(St,{}),e.jsx("group",{ref:a,children:e.jsx(Nt,{})}),e.jsx("group",{ref:d,visible:!1,children:e.jsx(un,{})})]})}function pn(){const t=l.useMemo(()=>Array.from({length:54},(n,s)=>{const r=Math.floor(s/6),o=r%2?1:-1,i=1.4+A(s+3)*1.6;return{position:[o*(5+A(r+1)*9)+(s%6-2.5)*1.2,14+r*6+A(s)*1.5,-7-A(r+2)*8],scale:[i,i*.6,i*.8],rotation:[A(s+5)*3,A(s+6)*3,0]}}),[]);return e.jsxs(ht,{items:t,children:[e.jsx("icosahedronGeometry",{args:[1,1]}),e.jsx("meshStandardMaterial",{color:"#ffd3cf",emissive:"#8a4a86",emissiveIntensity:.35,flatShading:!0})]})}function hn(){const t=l.useRef();return T(({camera:n})=>{t.current.position.copy(n.position),t.current.material.opacity=k.smoothstep(n.position.y,10,90)}),e.jsxs("mesh",{ref:t,renderOrder:-.5,frustumCulled:!1,raycast:()=>null,children:[e.jsx("sphereGeometry",{args:[140,16,12]}),e.jsx("meshBasicMaterial",{color:"#0b0824",side:pt,transparent:!0,opacity:0,depthWrite:!1})]})}const H=[["certs",[-4.5,2,-1],m.gold],["education",[-2,-1.2,1],"#8a7bd8"],["awards",[.5,2.4,-2],m.pink],["projects",[3,-.8,0],m.aqua],["skills",[5,1.6,-2],m.coral]],de=()=>Le(({size:t})=>t.width<t.height);function mn(t,n){const s=document.createElement("canvas");s.width=4,s.height=128;const r=s.getContext("2d"),o=new Z(t);for(let a=0,d=0;a<128;d++){const c=5+A(n+d)*18;r.fillStyle="#"+o.clone().multiplyScalar(.55+A(n+d+40)*.75).getHexString(),r.fillRect(0,a,4,c+1),a+=c}const i=new Ce(s);return i.colorSpace=Pe,i}const xn=`
varying vec3 vNormal, vView;
void main() {
  vec4 view = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = -view.xyz;
  gl_Position = projectionMatrix * view;
}`,gn=`
uniform vec3 tint;
varying vec3 vNormal, vView;
void main() {
  float edge = clamp(-dot(normalize(vNormal), normalize(vView)) / 0.6, 0.0, 1.0);
  gl_FragColor = vec4(tint, edge * edge * 0.8);
  #include <colorspace_fragment>
}`,vn={box:new Pt(1,1,1),cylinder:new Ge(.5,.5,1,12),cup:new Ge(.5,.22,1,12),cone:new kt(.5,1,4),ball:new zt(.5,1),ring:new Ne(.5,.11,6,20),band:new Ne(.5,.022,6,48)},xe=new Map;function yn(t){return xe.has(t)||xe.set(t,new Bt({color:t,emissive:t,emissiveIntensity:.22,roughness:.6,flatShading:!0})),xe.get(t)}const b=({shape:t="box",color:n,...s})=>e.jsx("mesh",{geometry:vn[t],material:yn(n),...s}),jn=new E(0,1,0);function q({dir:t,turn:n=0,children:s}){const[r,o]=l.useMemo(()=>{const i=new E(...t).normalize();return[i.clone().multiplyScalar(.77),new Rt().setFromUnitVectors(jn,i)]},[t]);return e.jsx("group",{position:r,quaternion:o,children:e.jsx("group",{"rotation-y":n,children:s})})}const Sn=()=>e.jsxs("group",{children:[e.jsx(b,{color:"#4f7fe0",position:[-.07,.12,0],"rotation-z":.35,scale:[.09,.26,.04]}),e.jsx(b,{color:m.coral,position:[.07,.12,0],"rotation-z":-.35,scale:[.09,.26,.04]}),e.jsx(b,{shape:"cylinder",color:m.gold,position:[0,.33,0],"rotation-x":Math.PI/2,scale:[.34,.07,.34]}),e.jsx(b,{shape:"ball",color:"#fff1d6",position:[0,.33,.04],scale:.14})]}),wn=()=>e.jsx("group",{children:[[m.coral,.42,0],["#fff1d6",.36,.4],[m.aqua,.38,-.3]].map(([t,n,s],r)=>e.jsx(b,{color:t,position:[0,.07+r*.1,0],"rotation-y":s,scale:[n,.09,.28]},t))}),tt=()=>e.jsxs("group",{children:[e.jsx(b,{color:"#fff1d6",position:[0,.06,0],scale:[.66,.1,.4]}),[-.22,-.073,.073,.22].map(t=>e.jsx(b,{shape:"cylinder",color:"#fff1d6",position:[t,.24,.1],scale:[.07,.28,.07]},t)),e.jsx(b,{color:"#d9a07a",position:[0,.24,-.06],scale:[.54,.28,.2]}),e.jsx(b,{shape:"cone",color:m.coral,position:[0,.49,0],"rotation-y":Math.PI/4,scale:[.86,.22,.52]})]}),bn=()=>e.jsxs("group",{children:[e.jsx(b,{color:"#5b3f8c",position:[0,.07,0],scale:[.24,.1,.24]}),e.jsx(b,{shape:"cylinder",color:m.gold,position:[0,.19,0],scale:[.07,.16,.07]}),e.jsx(b,{shape:"cup",color:m.gold,position:[0,.38,0],scale:[.34,.26,.34]}),[-.19,.19].map(t=>e.jsx(b,{shape:"ring",color:m.gold,position:[t,.4,0],scale:.17},t))]}),Mn=()=>e.jsxs("group",{children:[e.jsx(b,{shape:"cup",color:"#c96a4a",position:[0,.1,0],scale:[.26,.2,.26]}),[0,1,2,3,4].map(t=>e.jsx(b,{shape:"ball",color:t%2?"#3f8a58":"#8ec46a",position:[Math.sin(t*1.26)*.11,.33+t%2*.07,Math.cos(t*1.26)*.11],rotation:[Math.cos(t*1.26)*.6,0,-Math.sin(t*1.26)*.6],scale:[.1,.34,.07]},t))]}),En=()=>e.jsxs("group",{children:[e.jsx(b,{color:"#1c1f2b",position:[0,.2,0],scale:[.5,.3,.2]}),e.jsx(b,{color:"#c9bfe8",position:[-.11,.39,0],scale:[.17,.08,.15]}),e.jsx(b,{shape:"cylinder",color:"#c9bfe8",position:[.05,.19,.15],"rotation-x":Math.PI/2,scale:[.24,.14,.24]}),e.jsx(b,{shape:"cylinder",color:"#5aa9e6",position:[.05,.19,.23],"rotation-x":Math.PI/2,scale:[.15,.03,.15]})]}),_n=({color:t})=>e.jsxs("group",{"rotation-x":-Math.PI/2,position:[0,.1,0],children:[e.jsx(b,{shape:"ring",color:t,scale:[.36,.36,.9]}),Array.from({length:8},(n,s)=>e.jsx("group",{"rotation-z":s*Math.PI/4,children:e.jsx(b,{color:t,position:[0,.23,0],scale:[.09,.1,.09]})},s))]}),$=[[0,1,.25],[.9,.25,.45],[-.85,.3,.5],[.2,-.3,1],[-.3,.2,-1],[.6,-.7,-.3]];function An({id:t}){return t==="certs"?e.jsxs(e.Fragment,{children:[e.jsx(b,{shape:"band",color:m.gold,rotation:[1.25,.25,0],scale:2.5}),e.jsx(b,{shape:"band",color:"#fff1d6",rotation:[1.25,.25,0],scale:2.85}),$.slice(0,5).map((n,s)=>e.jsx(q,{dir:n,turn:s,children:e.jsx(Sn,{})},s))]}):t==="education"?e.jsxs(e.Fragment,{children:[e.jsx(q,{dir:$[0],children:e.jsx(tt,{})}),$.slice(1,6).map((n,s)=>e.jsx(q,{dir:n,turn:s*1.3,children:s%3===2?e.jsx(tt,{}):e.jsx(wn,{})},s))]}):t==="awards"?e.jsx(e.Fragment,{children:$.map((n,s)=>e.jsx(q,{dir:n,turn:s,children:e.jsx(bn,{})},s))}):t==="projects"?e.jsx(e.Fragment,{children:$.map((n,s)=>e.jsx(q,{dir:n,turn:s%2?.4:-.4,children:s%2?e.jsx(En,{}):e.jsx(Mn,{})},s))}):e.jsxs(e.Fragment,{children:[$.slice(0,5).map((n,s)=>e.jsx(q,{dir:n,turn:s,children:e.jsx(_n,{color:s%2?"#c9bfe8":m.gold})},s)),e.jsxs("group",{"rotation-z":.3,children:[e.jsx(b,{shape:"ball",color:"#e9e4ff",position:[1.35,0,0],scale:.32}),e.jsx(b,{shape:"ball",color:"#bfe9ff",position:[-1.2,.25,.6],scale:.22})]})]})}function Ln({id:t,position:n,color:s,label:r,seen:o,onPick:i,tagged:a,target:d,calm:c}){const p=l.useRef(),f=l.useRef(),u=l.useRef(0),v=de()?[n[0]*.52,n[1]*1.35+1.8,n[2]]:n,h=l.useMemo(()=>mn(s,n[0]*10+60),[s,n]),M=l.useMemo(()=>({tint:{value:new Z(s)}}),[s]);return T(({clock:x},y)=>{const w=Math.min(y,.05);u.current=d?c?1:Math.min(u.current+w/2.4,1):0;const g=u.current,S=g*g*(3-2*g),R=c?0:Math.sin(x.elapsedTime+n[0])*.15,O=d||v;p.current.position.set(k.lerp(v[0],O[0],S),k.lerp(v[1]+R,O[1],S),k.lerp(v[2],O[2],S)),p.current.scale.setScalar(1-S*.9),p.current.visible=g<1,c||(f.current.rotation.y+=w*.25)}),e.jsxs("group",{ref:p,position:v,onClick:x=>{x.stopPropagation(),a&&x.delta<8&&!G.moved&&i()},children:[e.jsxs("group",{ref:f,children:[e.jsxs("mesh",{children:[e.jsx("sphereGeometry",{args:[.8,32,20]}),e.jsx("meshStandardMaterial",{map:h,emissive:"#ffffff",emissiveMap:h,emissiveIntensity:o?.55:.12,roughness:.9})]}),e.jsx(An,{id:t})]}),e.jsxs("mesh",{children:[e.jsx("sphereGeometry",{args:[1,32,20]}),e.jsx("shaderMaterial",{vertexShader:xn,fragmentShader:gn,uniforms:M,side:pt,transparent:!0,depthWrite:!1})]}),a&&e.jsx(ke,{center:!0,position:[0,-1.55,0],zIndexRange:[4,0],children:e.jsxs("button",{className:"tag",onClick:i,children:[o?"✔ ":"",r]})})]})}function Cn(){return l.useMemo(()=>[[m.violet,-14,6,-24,30],[m.coral,15,-6,-28,24],[m.aqua,8,10,-32,22],[m.pink,-10,-10,-30,20],[m.violet,6,-1,-34,34]].map(([n,s,r,o,i],a)=>{const d=document.createElement("canvas");d.width=d.height=256;const c=d.getContext("2d"),p=new Z(n).getStyle().slice(4,-1);for(let u=0;u<14;u++){const j=a*20+u,v=128+(A(j)-.5)*120,h=128+(A(j+1)-.5)*80,M=30+A(j+2)*40,x=c.createRadialGradient(v,h,0,v,h,M);x.addColorStop(0,`rgba(${p},0.1)`),x.addColorStop(1,`rgba(${p},0)`),c.fillStyle=x,c.fillRect(0,0,256,256)}const f=new Ce(d);return f.colorSpace=Pe,{texture:f,position:[s,r,o],size:i}}),[]).map((n,s)=>e.jsx("sprite",{position:n.position,scale:n.size,raycast:()=>null,children:e.jsx("spriteMaterial",{map:n.texture,transparent:!0,depthWrite:!1,blending:ut})},s))}const Pn=["entrance","algorithms","security","lab","ibmRole","ibmMentor","ibmAwards"],nt=[[0,6.4],[1.3,6.25],[2.2,5.7],[3,6.2],[3.8,6.45],[3.75,5.95],[2.55,5.15],[3.6,5],[4.45,4.65],[3.65,4.25],[2.5,4.4],[3.2,3.75],[3.75,2.95],[2.95,3.1],[1.95,3.65],[1.05,3.1],[1,2.3],[2,1.9],[2.9,1.2],[2.45,.75],[1.9,1.15],[1.15,1.1],[1.3,0],[1.1,-1],[2,-1.35],[2.8,-2.2],[2.2,-2.5],[1.6,-1.9],[.95,-1.95]],kn=[[.8,-3.2],[1.05,-4.4],[1,-5.4],[.2,-6.2],[-1.3,-6.5],[-.4,-5.7],[-.15,-5],[-.4,-4],[-.8,-3]],st=[...nt,...kn,...nt.slice(1).reverse().map(([t,n])=>[-t,n])],ot=new Ut(st.map(([t,n])=>new E(t,n,0)),!0,"centripetal").getPoints(st.length*8),ue=[[0,6.4],[3.8,6.45],[-4.45,4.65],[3.75,2.95],[-1,2.3],[2.9,1.2],[-2.45,.75],[1.3,0],[-1.1,-1],[2.8,-2.2],[-2.2,-2.5],[.8,-3.2],[-.4,-4],[1,-5.4]],zn=new It(new E(-.8,4.55,0),new E(0,3.95,0),new E(.8,4.55,0)).getPoints(16).map(t=>t.toArray()),le=ue.length-H.length,Rn=t=>[...ue[le+t],0],rt=[...ue[0],0],Bn=([t,n])=>n>6.35&&!t?"top":t?Math.abs(t)>2==t>0?"left":"right":"bottom";function Un({s:t,lang:n,calm:s}){const r=l.useRef(),o=l.useRef(),i=l.useRef([]),a=l.useRef(0),d=l.useMemo(()=>[...Pn.map(f=>{var u;return(u=je.ZONES[f])==null?void 0:u[n]}),...F.map(([f])=>t.cards[f][0]),...H.map(([f])=>t.cards[f][0])].map(f=>Array.isArray(f)?f[0]:f&&typeof f=="object"?f.title||f.label||f.name:f).map(f=>String(f??"").split(/\s*·\s*/)[0]),[t,n]),c=l.useMemo(()=>ot.map(f=>f.toArray()),[]),p=l.useMemo(()=>new Tt(new Ot(ot.map(f=>new Ae(f.x,f.y)))),[]);return T((f,u)=>{a.current+=Math.min(u,.05);const j=s?100:a.current;i.current.forEach((v,h)=>v==null?void 0:v.scale.setScalar(k.smoothstep(j,h<le?.3+h*.15:2.1,h<le?.9+h*.15:2.6))),r.current&&(r.current.geometry.instanceCount=Math.round(k.clamp((j-2.5)/4,0,1)*(c.length-1))),o.current.material.opacity=k.smoothstep(j,6.3,7.8)*.16}),e.jsxs("group",{children:[e.jsx(Qe,{ref:r,points:c,color:m.aqua,lineWidth:2.5}),e.jsx("mesh",{ref:o,geometry:p,position:[0,0,-.1],raycast:()=>null,children:e.jsx("meshBasicMaterial",{color:m.pink,transparent:!0,opacity:0,depthWrite:!1})}),e.jsx(Qe,{points:zn,color:m.pink,lineWidth:2.5}),[-1.15,1.15].map(f=>e.jsxs("mesh",{position:[f,5.1,0],children:[e.jsx("sphereGeometry",{args:[.24,12,10]}),e.jsx("meshBasicMaterial",{color:m.pink})]},f)),ue.map((f,u)=>e.jsxs("group",{position:[...f,.05],children:[e.jsx("group",{ref:j=>{i.current[u]=j},scale:0,children:e.jsxs("mesh",{children:[e.jsx("octahedronGeometry",{args:[.24,0]}),e.jsx("meshBasicMaterial",{color:X(m.gold,1.6),toneMapped:!1})]})}),e.jsx(ke,{zIndexRange:[4,0],children:e.jsx("span",{className:`star-label ${Bn(f)}`,style:{animationDelay:s?"0s":`${u<le?.5+u*.15:2.3}s`},children:d[u]})})]},u))]})}function In({lang:t,portrait:n}){const s=l.useMemo(Ft,[]),r=l.useMemo(()=>Ht(wt[t]),[t]),o=l.useRef(null),i=a=>{!a||o.current===a||(o.current=a,a.map=r,a.needsUpdate=!0)};return e.jsxs(e.Fragment,{children:[e.jsx("color",{attach:"background",args:["#1b1642"]}),e.jsx("hemisphereLight",{args:["#a993f0","#3a2035",.8]}),e.jsx("directionalLight",{position:[3,6,5],intensity:.45,color:"#ff9ebb"}),e.jsx(Wt,{portrait:n,view:s,notes:bt[t],screen:i,screenOn:!0,ready:!1,onPower:()=>{},shadows:!xt()}),e.jsx("group",{position:[1.4,.08,.4],scale:.3,"rotation-y":.4,children:e.jsx(St,{})})]})}const Tn=()=>e.jsxs("div",{className:"lids","aria-hidden":"true",children:[e.jsx("i",{}),e.jsx("i",{})]});function On({s:t,linkedin:n,onReplay:s}){return e.jsxs("div",{className:"card end",children:[e.jsx("h3",{children:t.endTitle}),e.jsx("p",{children:t.endText}),e.jsx("a",{href:"#/resume",children:t.resume}),e.jsx("a",{href:n,target:"_blank",rel:"noreferrer",children:"LinkedIn"}),e.jsx("button",{onClick:s,children:t.replay})]})}const ge={eye:new E(.95,.5,2.5),look:new E(-.5,.45,0),roll:.55};function Dn(t,n,s,r){const o=t*t*(3-2*t),i=n?2.1:1;return s.set(0,2.3,6*i),r.set(0,.8,0),s.lerpVectors(ge.eye,s,o),r.lerpVectors(ge.look,r,o),ge.roll*(1-o)}const Gn=l.lazy(()=>Mt(()=>import("./PostFX-DwoMlze4.js"),__vite__mapDeps([0,1,2,3,4]))),Nn=350,ve=1.7,ye={from:2.3,length:2.6,end:5.2},it=t=>t*t*(3-2*t),Y=t=>k.clamp(t,0,1);function ie(t,n,s,r,o){const i=n?1.8:1;if(t==="work")o.set(0,1.5,0),r.set(0,1.5+4*i,16.5*i);else if(t==="universe"){const a=Math.tan(k.degToRad(22.5));o.set(0,D+.3,0),r.set(0,D+.3,Math.max(9.6/a,5/(a*s)))}else o.set(0,D+.8,0),r.set(0,D+2.5,11.5*i)}const K=new ft;function Fn({stage:t,cut:n,flight:s,calm:r,onStage:o}){const i=Le(p=>p.gl.domElement),a=de(),d=l.useRef(null),c=l.useMemo(()=>Object.fromEntries(["position","target","look","a","b","chase","ahead"].map(p=>[p,new E])),[]);return l.useEffect(()=>qt(i),[i]),T(({camera:p,pointer:f,size:u},j)=>{const v=Math.min(j,.05);let h=d.current;if(!h||h.stage!==t||h.cut!==n){const S=!h||h.cut!==n;(h==null?void 0:h.stage)!==t&&(Kt(-G.yaw,-G.pitch),G.zoom=1),h=d.current={stage:t,cut:n,time:0,snap:S,from:p.position.clone()}}h.time+=v;const M=u.width/u.height,{position:x,target:y,look:w}=c;if(t==="wake"||t==="end"){const S=r||t==="end"?1:Y((h.time-ye.from)/ye.length),R=Dn(S,a,p.position,w);p.lookAt(w),p.rotateZ(R),t==="wake"&&h.time>(r?.8:ye.end)&&o("end");return}if(t==="rocket"){const S=s.current.k,R=Ee(S,a,c.a);ie("work",a,M,x,y),c.chase.copy(R).add(c.b.set(a?2:4.5,.5,a?19:12)),c.ahead.copy(R),c.ahead.y+=1.8;const O=it(Y(S/.25)),te=it(Y((S-.65)/.35));if(x.lerp(c.chase,O),y.lerp(c.ahead,O),ie("galaxy",a,M,c.a,c.b),x.lerp(c.a,te),y.lerp(c.b,te),S>0){const V=D+.8-Ee(1,a,c.b).y,J=Math.max(0,y.y-s.current.position.y-V);x.y-=J,y.y-=J,p.position.copy(x),p.lookAt(w.copy(y));return}}else if(t==="dive"){ie("universe",a,M,x,y);const S=Y(h.time/ve)**3;c.a.set(rt[0],D+rt[1],0),p.position.copy(x).lerp(c.b.copy(c.a).setZ(.6),S),p.lookAt(w.copy(y).lerp(c.a,Y(h.time/ve*2))),h.time>ve&&o("wake");return}else ie(t,a,M,x,y),x.sub(y),K.setFromVector3(x),K.theta+=G.yaw,K.phi=k.clamp(K.phi-G.pitch*.6,.35,1.75),K.radius*=G.zoom,x.setFromSpherical(K).add(y),!r&&t!=="universe"&&(x.x+=f.x*1.2,x.y+=f.y*.6);const g=h.snap||r?1:1-Math.exp(-v*(t==="universe"?1.6:4));h.snap=!1,p.position.lerp(x,g),p.lookAt(w.lerp(y,g))}),null}function Hn(){const t=l.useRef();return T(({camera:n})=>t.current.position.copy(n.position)),e.jsx("group",{ref:t,children:e.jsx(sn,{radius:60,depth:30,count:1500,factor:3,fade:!0,speed:1})})}function Wn({onReady:t}){Gt(Qt);const n=l.useRef(0);return T(()=>{++n.current===6&&(t==null||t())}),null}function Vn({stage:t,s:n,lang:s,calm:r,seen:o,pick:i,flight:a,onArrive:d}){const c=de(),p=t==="work"||t==="rocket",f=t==="universe"||t==="dive";return e.jsxs(e.Fragment,{children:[e.jsx("color",{attach:"background",args:["#0b0824"]}),e.jsx("hemisphereLight",{args:["#ffd9cf","#3d2f6b",1]}),e.jsx("directionalLight",{position:[5,8,5],intensity:2.2,color:"#ffc48a"}),e.jsx("directionalLight",{position:[-7,2,-6],intensity:1.2,color:"#9a72e8"}),e.jsx(Hn,{}),p&&e.jsxs(e.Fragment,{children:[e.jsx($t,{}),e.jsx(hn,{}),e.jsx(ln,{s:n,portrait:c,seen:o,onPick:i}),e.jsx(pn,{})]}),e.jsx(fn,{stage:t,flight:a,portrait:c,calm:r,onArrive:d}),e.jsxs("group",{position:[0,D,0],children:[e.jsx(Cn,{}),H.map(([u,j,v],h)=>e.jsx(Ln,{id:u,position:j,color:v,calm:r,label:n.cards[u][0],seen:o.includes(u),onPick:()=>i(u),tagged:t==="galaxy",target:f?Rn(h):null},u)),f&&e.jsx(Un,{s:n,lang:s,calm:r})]})]})}function Xn({lang:t,onReplay:n,onReady:s}){const r=je.STAGES[t],[o,i]=l.useState("work"),[a,d]=l.useState(null),[c,p]=l.useState([]),[f,u]=l.useState(!0),[j,v]=l.useState(!1),[h,M]=l.useState(0),x=l.useRef({k:0,position:new E}),y=l.useRef(0),w=l.useMemo(mt,[]);l.useEffect(()=>()=>clearTimeout(y.current),[]);const g=z=>{d(z),p(N=>N.includes(z)?N:[...N,z])},S=z=>{d(null),i(z)},R=z=>{y.current||(v(!0),y.current=setTimeout(()=>{S(z),M(N=>N+1),y.current=setTimeout(()=>{y.current=0,v(!1)},120)},Nn))},O=z=>w?R(z):S(z),te=o==="wake"||o==="end",V=z=>z.filter(([N])=>c.includes(N)).length,J=V(F)===F.length,Be=V(H)===H.length,Ue={work:J?r.ready:r.work,rocket:r.launch,galaxy:Be?r.done:r.galaxy,universe:r.universe}[o],Ie={work:"galaxy",rocket:"galaxy",galaxy:"universe",universe:"wake",dive:"wake",wake:"end"}[o];return e.jsxs("div",{className:`play finale${o==="wake"&&!w?" waking":""}`,children:[e.jsxs(Dt,{shadows:!xt(),dpr:[1,1.5],camera:{fov:45,position:[0,5.5,16.5]},children:[e.jsx(Vt,{bounds:()=>[45,58],onDecline:()=>u(!1)}),e.jsx(l.Suspense,{fallback:null,children:e.jsx(Wn,{onReady:s})}),te?e.jsx(qn,{lang:t}):e.jsx(Vn,{stage:o,s:r,lang:t,calm:w,seen:c,pick:g,flight:x,onArrive:()=>S("galaxy")}),e.jsx(Fn,{stage:o,cut:h,flight:x,calm:w,onStage:S}),f&&e.jsx(l.Suspense,{fallback:null,children:e.jsx(Gn,{})})]}),o==="wake"&&!w&&e.jsx(Tn,{}),e.jsx("div",{className:`fade${j?" on":""}${o==="dive"?" dive":""}`}),Ue&&e.jsxs("div",{className:"hud",children:[o==="work"?e.jsx(He,{lang:t,at:2,count:V(F),total:F.length,unit:"companies"}):e.jsx(He,{lang:t,at:3,count:V(H),total:o==="galaxy"?H.length:0,unit:"planets"}),e.jsx("div",{children:Ue})]}),a&&e.jsxs("div",{className:"card low",children:[e.jsx("h3",{children:r.cards[a][0]}),Array.isArray(r.cards[a][1])?e.jsx("ul",{children:r.cards[a][1].map(z=>e.jsx("li",{children:z},z))}):e.jsx("p",{children:r.cards[a][1]})]}),o==="work"&&J&&e.jsxs("button",{className:"action pulse",onClick:()=>O(w?"galaxy":"rocket"),children:["🚀 ",r.fly]}),o==="galaxy"&&Be&&e.jsx("button",{className:"action pulse",onClick:()=>O("universe"),children:r.universeBtn}),o==="universe"&&e.jsx("button",{className:"action pulse",onClick:()=>w?R("wake"):S("dive"),children:r.wake}),Ie&&e.jsx("button",{className:"skip",onClick:()=>R(Ie),children:r.skip}),o==="end"&&e.jsx(On,{s:r,linkedin:je.LINKEDIN,onReplay:n})]})}function qn({lang:t}){const n=de();return e.jsx(In,{lang:t,portrait:n})}export{Xn as default};
