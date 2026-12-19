export type Vec3 = [x: number, y: number, z: number]

// Distance from the centre of the globe to the camera, in globe radii.
export const CAMERA = 3.4

// 0°, 0° faces the camera and north is up.
export function toSphere(latitude: number, longitude: number): Vec3 {
  const lat = (latitude * Math.PI) / 180
  const lon = (longitude * Math.PI) / 180
  return [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)]
}

// Same rotation and perspective as the vertex shader, for the logos that are HTML.
export function project([x, y, z]: Vec3, spin: number, tilt: number) {
  const x1 = x * Math.cos(spin) + z * Math.sin(spin)
  const z1 = z * Math.cos(spin) - x * Math.sin(spin)
  const y2 = y * Math.cos(tilt) - z1 * Math.sin(tilt)
  const z2 = y * Math.sin(tilt) + z1 * Math.cos(tilt)
  const scale = CAMERA / (CAMERA - z2)
  return { x: x1 * scale, y: y2 * scale, depth: z2, scale }
}
