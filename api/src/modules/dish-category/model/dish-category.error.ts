import { BadRequestError } from '~/utils/error.res.js'

export const DuplicateNameError = (name: string) => {
  return new BadRequestError(`Dish category with name "${name}" already exists.`)
}

export const DishCategoryNotFoundError = (id: string) => {
  return new BadRequestError(`Dish category with id "${id}" not found.`)
}
