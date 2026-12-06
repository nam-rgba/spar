import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
import z from 'zod'
import { Store } from './store.entity.js'
import { CoreEntity } from './base.entity.js'

@Entity()
export class User extends CoreEntity {
  @Column({
    nullable: true,
    type: 'varchar'
  })
  name: string

  @Column({
    nullable: false,
    type: 'varchar'
  })
  password!: string

  @Column({
    type: 'varchar',
    nullable: true
  })
  avatar?: string

  @Column({
    unique: true,
    nullable: false,
    type: 'varchar'
  })
  email!: string

  @Column({
    type: 'boolean',
    default: true
  })
  isVerify: boolean = true

  @OneToMany(() => Store, (store) => store.merchant, {
    onDelete: 'CASCADE'
  })
  stores?: Store[]
}

export const UserQuery = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(10),
  search: z.string().optional()
})

export const UserCreateSchema = z.object({
  name: z.string().min(1, { message: 'Name is required' }),
  email: z.email({ message: 'Invalid email address' })
})

export const UserParamsSchema = z.object({
  id: z.number().int().min(1, { message: 'Invalid user ID' })
})
