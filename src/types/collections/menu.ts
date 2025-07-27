import { CategoryTypeResponse } from "./category";

export type MenuTypeResponse = {
  category: string[],
  collectionId: string,
  collectionName: string,
  created: string,
  expand: CategoryExpandType,
  id: string,
  name: string,
  updated: string,
}

export type CategoryExpandType = {
  category: CategoryTypeResponse[],
}

