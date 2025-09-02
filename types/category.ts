export interface Category {
  id: string
  name: string
  icon_url: string
  img_url: string
  url: string
  description: string
  product_count: number
}

export interface CategoriesResponse {
  categories: Category[]
  total: number
}
