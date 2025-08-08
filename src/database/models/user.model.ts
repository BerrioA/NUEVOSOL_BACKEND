import {
  AllowNull,
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  HasMany,
  IsEmail,
  IsUUID,
  Length,
  Model,
  PrimaryKey,
  Table,
  Unique,
} from "sequelize-typescript";
import { Role } from "./role.model.ts";
import { Tour } from "./tour.model.ts";

@Table({ tableName: "Users" })
export class User extends Model {
  @IsUUID(4)
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @AllowNull(false)
  @Length({ min: 3, max: 30 })
  @Column(DataType.STRING)
  declare name: string;

  @AllowNull(true)
  @Length({ min: 3, max: 30 })
  @Column(DataType.STRING)
  declare second_name: string;

  @AllowNull(false)
  @Length({ min: 3, max: 30 })
  @Column(DataType.STRING)
  declare last_name: string;

  @AllowNull(false)
  @Length({ min: 3, max: 30 })
  @Column(DataType.STRING)
  declare second_last_name: string;

  @AllowNull(false)
  @IsEmail
  @Unique
  @Column(DataType.STRING)
  declare email: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare password: string;

  @ForeignKey(() => Role)
  @Column(DataType.UUID)
  declare roleId: string;

  @BelongsTo(() => Role)
  declare role: Role;

  @HasMany(() => Tour)
  declare tours: Tour[];
}
