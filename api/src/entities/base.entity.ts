import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn
} from 'typeorm'
import { Store } from './store.entity.js'

@Entity()
export abstract class CoreEntity {
  @PrimaryGeneratedColumn()
  id: number

  @Column({
    type: 'int',
    nullable: true,
    select: false
  })
  storeId: number

  @ManyToOne(() => Store, (store) => store.ingredients)
  @JoinColumn({ name: 'storeId' })
  store: Store

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date

  @Column({ type: 'boolean', default: false })
  isDeleted: boolean

  @DeleteDateColumn({ type: 'timestamptz', nullable: true })
  deletedAt?: Date
}
