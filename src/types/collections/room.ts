import { MenuTypeResponse } from "./menu"

export type RoomTypeResponse = {
  collectionId: string,
  collectionName: string,
  exclude_item: string[],
  created: string,
  expand: MenuExpandType,
  floor: string,
  id: string,
  menu: string,
  name: string,
  qrcode: string,
  updated: string,
  url: string,
}

export type MenuExpandType = {
  menu: MenuTypeResponse,
}