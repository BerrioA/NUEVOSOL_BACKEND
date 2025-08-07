import {
  AllowNull,
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  IsEmail,
  IsUUID,
  Length,
  Model,
  PrimaryKey,
  Table,
  Unique,
} from "sequelize-typescript";
import { Role } from "./role.model.ts";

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
  name!: string;

  @AllowNull(true)
  @Length({ min: 3, max: 30 })
  @Column(DataType.STRING)
  second_name!: string;

  @AllowNull(false)
  @Length({ min: 3, max: 30 })
  @Column(DataType.STRING)
  last_name!: string;

  @AllowNull(false)
  @Length({ min: 3, max: 30 })
  @Column(DataType.STRING)
  second_last_name!: string;

  @AllowNull(false)
  @IsEmail
  @Unique
  @Column(DataType.STRING)
  email!: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  password!: string;

  @ForeignKey(() => Role)
  @Column(DataType.UUID)
  roleId!: string;

  @BelongsTo(() => Role)
  role!: Role;
}
