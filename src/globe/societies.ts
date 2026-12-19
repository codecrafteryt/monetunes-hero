import ascap from '../assets/diagram/ascap.png'
import gema from '../assets/diagram/gema.png'
import jasrac from '../assets/diagram/jasrac.png'
import prs from '../assets/diagram/prs.png'
import sacem from '../assets/diagram/sacem.png'
import aacimh from '../assets/societies/aacimh.webp'
import abramus from '../assets/societies/abramus.webp'
import acam from '../assets/societies/acam.webp'
import acdam from '../assets/societies/acdam.webp'
import acum from '../assets/societies/acum.webp'
import addaf from '../assets/societies/addaf.webp'
import aei from '../assets/societies/aei-guatemala.webp'
import agadu from '../assets/societies/agadu.webp'
import akka from '../assets/societies/akka-laa.webp'
import akm from '../assets/societies/akm.webp'
import albautor from '../assets/societies/albautor.webp'
import amar from '../assets/societies/amar.webp'
import { toSphere } from './math'

// Latitude and longitude of each society's home country. Close neighbours are
// moved a few degrees apart, or their logos would cover each other.
export const societies = [
  { logo: prs, at: toSphere(55, -5) }, // United Kingdom
  { logo: sacem, at: toSphere(45, 0) }, // France
  { logo: gema, at: toSphere(54, 13) }, // Germany
  { logo: akm, at: toSphere(45, 16) }, // Austria
  { logo: akka, at: toSphere(60, 30) }, // Latvia
  { logo: albautor, at: toSphere(36, 22) }, // Albania
  { logo: acum, at: toSphere(30, 36) }, // Israel
  { logo: jasrac, at: toSphere(36, 138) }, // Japan
  { logo: ascap, at: toSphere(41, -76) }, // United States
  { logo: acdam, at: toSphere(25, -77) }, // Cuba
  { logo: aei, at: toSphere(17, -99) }, // Guatemala
  { logo: aacimh, at: toSphere(14, -86) }, // Honduras
  { logo: acam, at: toSphere(2, -90) }, // Costa Rica
  { logo: amar, at: toSphere(-6, -58) }, // Brazil
  { logo: addaf, at: toSphere(-12, -43) }, // Brazil
  { logo: abramus, at: toSphere(-24, -50) }, // Brazil
  { logo: agadu, at: toSphere(-36, -58) }, // Uruguay
]
