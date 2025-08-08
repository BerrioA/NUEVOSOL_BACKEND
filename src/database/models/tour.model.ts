import {
  Table,
  Model,
  Column,
  DataType,
  PrimaryKey,
  IsUUID,
  Default,
  AllowNull,
  Unique,
  Length,
  ForeignKey,
  BelongsTo,
} from "sequelize-typescript";
import { User } from "./user.model.ts";

@Table({ tableName: "Tours" })
export class Tour extends Model {
  @IsUUID(4)
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @AllowNull(false)
  @Unique
  @Length({ min: 3, max: 150 })
  @Column(DataType.STRING)
  declare name: string;

  @AllowNull(false)
  @Column(DataType.DECIMAL(10, 2))
  declare price: number;

  @AllowNull(false)
  @Column(DataType.JSONB)
  declare includes: object[];

  @AllowNull(false)
  @Column(DataType.JSONB)
  declare routes: object[];

  @AllowNull(true)
  @Column(DataType.STRING)
  declare imageUrl: string;

  @ForeignKey(() => User)
  @Column(DataType.UUID)
  declare userId: string;

  @BelongsTo(() => User)
  declare user: User;
}
