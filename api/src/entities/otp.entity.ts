import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm'
import { CoreEntity } from './base.entity.js'

export enum OtpTokenType {
  VERIFY_EMAIL = 'VERIFY_EMAIL',
  RESET_PASSWORD = 'RESET_PASSWORD'
}

@Entity('otp')
export class OTP extends CoreEntity {
  @Column({ type: 'enum', enum: OtpTokenType })
  type!: OtpTokenType

  @Column({ type: 'varchar', unique: true })
  token!: string

  @Column({ type: 'varchar' })
  email!: string

  @Column({ type: 'int', nullable: true })
  userId!: number | null

  @Column({ type: 'timestamptz' })
  expiresAt!: Date

  @Column({ type: 'timestamptz', nullable: true })
  usedAt!: Date | null
}
