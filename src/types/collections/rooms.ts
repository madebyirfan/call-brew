export type AllRoomsResponseType = Root2[]

export interface Root2 {
  collectionId: string
  collectionName: string
  created: string
  expand: Expand
  floor: string
  id: string
  menu: string
  name: string
  qrcode: string
  updated: string
  url: string
}

export interface Expand {
  floor: Floor
}

export interface Floor {
  collectionId: string
  collectionName: string
  created: string
  expand: Expand2
  id: string
  location: string
  name: string
  number: number
  updated: string
}

export interface Expand2 {
  location: Location
}

export interface Location {
  collectionId: string
  collectionName: string
  created: string
  id: string
  name: string
  updated: string
}