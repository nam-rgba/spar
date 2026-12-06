import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
import { User } from './user.entity.js'
import { CoreEntity } from './base.entity.js'
import { Dish } from './dish.entity.js'
import { Ingredient } from './ingredient.entity.js'
import { Unit } from './unit.entity.js'
import { Table } from './table.entity.js'
import { Material } from './material.entity.js'
import { Provider } from './provider.entity.js'

@Entity()
export class Store extends CoreEntity {
  @Column({
    nullable: false,
    type: 'varchar'
  })
  name!: string

  @Column({
    nullable: true,
    type: 'varchar'
  })
  logo?: string

  @Column({
    nullable: true,
    type: 'varchar'
  })
  description?: string

  @Column({
    type: 'varchar'
  })
  address: string

  @Column({
    type: 'boolean',
    default: true
  })
  isVerify: boolean = true

  @Column({
    type: 'int',
    nullable: true,
    select: false
  })
  merchantId?: number

  @ManyToOne(() => User, (user) => user.stores)
  @JoinColumn({ name: 'merchantId' })
  merchant: User

  @OneToMany(() => Dish, (dish) => dish.store)
  @JoinColumn({})
  dishes: Dish[]

  @OneToMany(() => Ingredient, (ingredient) => ingredient.store)
  @JoinColumn({})
  ingredients: Ingredient[]

  @OneToMany(() => Unit, (unit) => unit.store)
  units: Unit[]

  @OneToMany(() => Table, (table) => table.store)
  tables: Table[]

  @OneToMany(() => Material, (material) => material.store)
  materials: Material[]

  @OneToMany(() => Provider, (provider) => provider.store)
  providers: Provider[]
}
