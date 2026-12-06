import { Column, Entity, ManyToOne, OneToMany } from 'typeorm'
import { CoreEntity } from '~/entities/base.entity.js'
import { Dish } from '~/entities/dish.entity.js'

@Entity()
export class DishCategory extends CoreEntity {
  @Column({ type: 'varchar', length: 255 })
  name!: string

  @OneToMany(() => Dish, (dish) => dish.category, { onDelete: 'CASCADE' })
  dishes: Dish[]
}
