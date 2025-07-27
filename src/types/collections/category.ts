import { ItemTypeResponse } from "./item"

export type CategoryTypeResponse = {
  collectionId: string,
  collectionName: string,
  created: string,
  expand: ItemExpandType
  id: string,
  image: string,
  item: string[],
  menu: string,
  name: string,
  updated: string,
}

export type ItemExpandType = {
  item: ItemTypeResponse[]
}
